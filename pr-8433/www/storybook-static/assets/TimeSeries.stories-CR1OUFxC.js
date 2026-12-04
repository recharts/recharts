import{R as e}from"./iframe-_vWdhhdZ.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-Cm66gSiz.js";import{R as h}from"./zIndexSlice-vISoB9ZV.js";import{C as g}from"./ComposedChart-2muO0P-P.js";import{L as x}from"./Line-Bv_tZMn8.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-UjbocUkm.js";import{T as V}from"./Tooltip-QoZKboBp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DMSFLxT2.js";import"./get-cmkoey9f.js";import"./CartesianAxis-CisFfu4Z.js";import"./Layer-DETHE3SN.js";import"./Text-DPHt1UX_.js";import"./ZIndexLayer-DhrYxn8U.js";import"./index-D92F-wkQ.js";import"./index-Cs4a8RzT.js";import"./Label-CHa8f8_1.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-drBpGFwH.js";import"./redux-toolkit.esm-Du94eVF-.js";import"./types-BCLHk2vN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CyYueLvO.js";import"./index-FzRPuqlk.js";import"./index-C3tR4S-D.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-CUI3lld9.js";import"./RechartsWrapper-BI0sLHyp.js";import"./index-D_xtcR2G.js";import"./fillDefinitions-DUYiNao8.js";import"./CartesianChart-CYXfaR9O.js";import"./chartDataContext-CNASIaEl.js";import"./CategoricalChart-B4Za4N1a.js";import"./getRadiusAndStrokeWidthFromDot-DYemPX_N.js";import"./Curve-D6RkvBfz.js";import"./step-AIEaS2vG.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CMfnXQsI.js";import"./dataEntryStyles-BnNcd44N.js";import"./ActivePoints-D3UE0mDT.js";import"./Dot-CmUF4xz3.js";import"./activeStyles-Bmls3-gp.js";import"./useAnimationId-Cy6WiX1q.js";import"./Symbols-B2i8O9BB.js";import"./symbol-C4K4dYwS.js";import"./ErrorBarContext-BI_Aq_zU.js";import"./SetGraphicalItem-BKYY-V5R.js";import"./ActiveShapeUtils-D6YqI1hu.js";import"./useEffectiveDataKey-BGBhUfOg.js";import"./getUniqPayload-DzsWkMvn.js";import"./uniqBy-CCMksIdQ.js";import"./iteratee-B0kBV2mW.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DCUWLtsE.js";import"./Rectangle-Cauei_9Q.js";import"./util-Dxo8gN5i.js";import"./Sector-ClyekILA.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,jt as __namedExportsOrder,Pt as default};
