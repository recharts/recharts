import{R as e}from"./iframe-Up88LqYZ.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-v0ZrILeK.js";import{R as h}from"./zIndexSlice-Bqzv1Vrs.js";import{C as g}from"./ComposedChart-BRIIlsgF.js";import{L as x}from"./Line-C94Ho38l.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Cq1Dx5il.js";import{T as V}from"./Tooltip-B5PBi9n6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4Yil-QUk.js";import"./get-cmkoey9f.js";import"./CartesianAxis-C7RKxyTT.js";import"./Layer-BM2PQyEP.js";import"./Text-DvWsY1wO.js";import"./ZIndexLayer-BAhFtwe0.js";import"./index-BGe_RtLx.js";import"./index-DjfPzfVK.js";import"./Label-DXSXJGA_.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DrqEztzP.js";import"./redux-toolkit.esm-DEhFLHS4.js";import"./types-DmRbSPeI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DFC_ZSD_.js";import"./index-BxPzB5G4.js";import"./index-Dx-DA6zb.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-CZobvgA8.js";import"./RechartsWrapper-YZWAHoL3.js";import"./index-BPFhjkAq.js";import"./fillDefinitions-8TQ_7ohY.js";import"./CartesianChart-DeouivKB.js";import"./chartDataContext-0Fyhbx96.js";import"./CategoricalChart-BWtUqWMw.js";import"./getRadiusAndStrokeWidthFromDot-Dvd9y3u-.js";import"./Curve-CY7Id-qZ.js";import"./step-pJ2KIKCV.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BmUh89J2.js";import"./dataEntryStyles-BJbRcmSj.js";import"./ActivePoints-DeqYAhxC.js";import"./Dot-B1U2ql5z.js";import"./activeStyles-BELCiaeB.js";import"./useAnimationId-CfdE7oEX.js";import"./Symbols-tGXfs6Y4.js";import"./symbol-WWZTB1LB.js";import"./ErrorBarContext-B6QbeAXx.js";import"./SetGraphicalItem-BpjMToiT.js";import"./ActiveShapeUtils-CCxWQbVQ.js";import"./useEffectiveDataKey-ffA8vEmV.js";import"./getUniqPayload-C8kMVV9U.js";import"./uniqBy-ClVJHctL.js";import"./iteratee-BpSnbZuL.js";import"./isArguments-D_mRQkS-.js";import"./Cross-rEORcR2O.js";import"./Rectangle-D3sBIvEc.js";import"./util-Dxo8gN5i.js";import"./Sector-B1_ZID9E.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
