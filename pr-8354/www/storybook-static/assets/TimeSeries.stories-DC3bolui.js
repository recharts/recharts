import{R as e}from"./iframe-DoROXIXx.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CdVdpEdL.js";import{R as h}from"./zIndexSlice-BP_gxJOx.js";import{C as g}from"./ComposedChart-Bq7kMOS5.js";import{L as x}from"./Line-D7R0-x_E.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DKJpozv3.js";import{T as V}from"./Tooltip--JWwNwyo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGcba4qr.js";import"./get-CjriyByo.js";import"./CartesianAxis-CnYRF-J6.js";import"./Layer-BVyU9cb_.js";import"./Text-BIpRCIm5.js";import"./ZIndexLayer-DgTk67hs.js";import"./index-BTNO8gk8.js";import"./index-Bu4WBGRu.js";import"./Label-CldlRwo7.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C4FUVKK1.js";import"./redux-toolkit.esm-DHNvJERx.js";import"./types-CDhf5U7l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BKcA_P6p.js";import"./index-VIt6nInu.js";import"./index-Ce121vtb.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-DkbeLPdZ.js";import"./RechartsWrapper-BwwzyfEx.js";import"./index-CSfjm2De.js";import"./fillDefinitions-CrVPA36G.js";import"./CartesianChart-UAgkO2vp.js";import"./chartDataContext-BW8Oc8wP.js";import"./CategoricalChart-CgT39luD.js";import"./getRadiusAndStrokeWidthFromDot-3xDmy8Wt.js";import"./Curve-BmPPgmZp.js";import"./step-C8eXdG5O.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-9w3HkX6f.js";import"./ActivePoints-JTT_Za08.js";import"./Dot-DsSTHLGr.js";import"./activeStyles-CaTZrFFz.js";import"./useAnimationId-Bp_z6wRU.js";import"./Symbols-dUUZnnJk.js";import"./symbol-I064bRNq.js";import"./ErrorBarContext-BHckWg0Y.js";import"./SetGraphicalItem-tyRUubND.js";import"./ActiveShapeUtils-CyGQ2dGK.js";import"./useEffectiveDataKey-DkDMWThU.js";import"./getUniqPayload-Dxdex00k.js";import"./uniqBy-BxGvyvC9.js";import"./iteratee-CYQSpZTN.js";import"./isArguments-yB-y1yaH.js";import"./Cross-C41xvhD6.js";import"./Rectangle-Dtx1fVcW.js";import"./util-Dxo8gN5i.js";import"./Sector-BfpoMdBw.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
