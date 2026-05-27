import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { stripe } from '../../../lib/stripe' // Убедись, что путь к stripe.ts правильный

// === STRIPE PRICE IDs FOR BMX SCOOTERS ===
// TODO: Replace with actual Stripe Price IDs when created
const STRIPE_PRICES: Record<string, { prod: string, dev: string }> = {
    'black': { 
        prod: 'price_1T4eesHSVM2lsj0JF3QX4aKI', // ID для черного
        dev: 'price_1T4by9FxNbQ4QwoifKmO4gxC' 
    },
    'oilslick': { 
        prod: 'price_1T4eesHSVM2lsj0JF3QX4aKI', // ID для Oil Slick
        dev: 'price_1T4by9FxNbQ4QwoifKmO4gxC' 
    },
    'red': { 
        prod: 'price_1T4eesHSVM2lsj0JF3QX4aKI', // ID для красного
        dev: 'price_1T4by9FxNbQ4QwoifKmO4gxC' 
    },
    'street-pro': { 
        prod: 'price_1T4eesHSVM2lsj0JF3QX4aKI', // TODO: Replace with Street Pro price ID
        dev: 'price_1T4by9FxNbQ4QwoifKmO4gxC'   // TODO: Replace with test Street Pro price ID
    },
    'bmx-stunt': { 
        prod: 'price_1T4eesHSVM2lsj0JF3QX4aKI', // TODO: Replace with BMX Stunt price ID
        dev: 'price_1T4by9FxNbQ4QwoifKmO4gxC'   // TODO: Replace with test BMX Stunt price ID
    },
    'urban-lite': { 
        prod: 'price_1T4eesHSVM2lsj0JF3QX4aKI', // TODO: Replace with Urban Lite price ID
        dev: 'price_1T4by9FxNbQ4QwoifKmO4gxC'   // TODO: Replace with test Urban Lite price ID
    }
};

export async function POST(request: Request) {
    try {
        const headersList = await headers()
        const origin = headersList.get('origin')
        const referer = headersList.get('referer') || ''

        const formData = await request.formData()
        const quantity = parseInt(formData.get('quantity') as string || '1', 10)
        
        // Get selected scooter variant ID from form (default to street-pro)
        const variantId = formData.get('variantId') as string || 'street-pro'

        const refererUrl = new URL(referer)
        const ttAccount = refererUrl.searchParams.get('tt_account')

        // Form URLs for successful and cancelled payment
        const successUrl = new URL(`${origin}/lp/mini-bmx-scooters/success`)
        successUrl.searchParams.set('session_id', '{CHECKOUT_SESSION_ID}')
        if (ttAccount) successUrl.searchParams.set('tt_account', ttAccount)

        const cancelUrl = new URL(`${origin}/lp/mini-bmx-scooters/failure`)
        if (ttAccount) cancelUrl.searchParams.set('tt_account', ttAccount)

        // Выбираем Price ID в зависимости от среды (dev/prod) и товара
        const environment = process.env.NODE_ENV === 'production' ? 'prod' : 'dev'
        const priceId = STRIPE_PRICES[variantId]?.[environment] 

        if (!priceId) {
            throw new Error(`Price ID for variant ${variantId} is missing.`);
        }

        // Создаем сессию в Stripe
        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                    price: priceId,
                    quantity: quantity,
                },
            ],
            mode: 'payment',
            success_url: successUrl.toString(),
            cancel_url: cancelUrl.toString(),
            billing_address_collection: 'required',
            shipping_address_collection: {
                allowed_countries: ['PL'],
            },
            locale: 'pl',
            metadata: {
                ...(ttAccount && { tt_account: ttAccount }),
                // Pass the actual variantId to metadata
                selected_variant: variantId 
            },
        })

        if (!session.url) {
            throw new Error('Failed to create checkout session')
        }

        return NextResponse.redirect(session.url, 303)
    } catch (err) {
        const error = err as { message: string; statusCode?: number }
        console.error("Stripe Checkout Error:", error);
        return NextResponse.json(
            { error: error.message },
            { status: error.statusCode || 500 }
        )
    }
}