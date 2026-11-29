import{R as e}from"./iframe-BKNwyRz1.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BskcsgPv.js";import{R as h}from"./zIndexSlice-DBCEuj4g.js";import{C as g}from"./ComposedChart-GvOhY8Xn.js";import{L as x}from"./Line-BzXPrwkp.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-7jLS-yAQ.js";import{T as V}from"./Tooltip-0bcjbBNo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BqXEabyw.js";import"./get-CjriyByo.js";import"./CartesianAxis-ADf9ujB2.js";import"./Layer-S0rO_c0F.js";import"./Text-BXkIwJg5.js";import"./ZIndexLayer-CX6LPgwO.js";import"./index-D55xDFRp.js";import"./index-CTS12npi.js";import"./Label-C5AhTAAW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C2gMbriF.js";import"./redux-toolkit.esm-BjF9AVep.js";import"./types-BBIyyuW7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DFXPQfOi.js";import"./index-Bwn5-ZKK.js";import"./index-nC1g_A_K.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-p6opHVsf.js";import"./RechartsWrapper-CYXZ2H5A.js";import"./index-NhLAgtPO.js";import"./fillDefinitions-BqF_cGSG.js";import"./CartesianChart-Dd4SZbBn.js";import"./chartDataContext-hGfXx8ib.js";import"./CategoricalChart-DM_u-VM6.js";import"./getRadiusAndStrokeWidthFromDot-ZQyRHtzo.js";import"./Curve-Bq8sKjt8.js";import"./step-BRyEjh7S.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-B96qHywY.js";import"./ActivePoints-Bm0t3xLm.js";import"./Dot-DnA2uoor.js";import"./activeStyles-IvZPkK2U.js";import"./useAnimationId-BKnbz0bc.js";import"./Symbols-Dh3uD-g1.js";import"./symbol-DHsdVpe-.js";import"./ErrorBarContext-D4GAo7aT.js";import"./SetGraphicalItem-DJ0CX63a.js";import"./ActiveShapeUtils-Df3neebv.js";import"./useEffectiveDataKey-C52Ip2_p.js";import"./getUniqPayload-B6IEktG1.js";import"./uniqBy-BuWqSx17.js";import"./iteratee-CJd6089Q.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DOi9ATLU.js";import"./Rectangle-CaWExaGP.js";import"./util-Dxo8gN5i.js";import"./Sector-BcomQzsW.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
