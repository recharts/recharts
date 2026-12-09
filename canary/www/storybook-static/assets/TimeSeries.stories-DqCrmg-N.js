import{R as e}from"./iframe-DyHKNaMK.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BNTOptrn.js";import{R as h}from"./zIndexSlice-BlcmPhMi.js";import{C as g}from"./ComposedChart-C0OUV0CE.js";import{L as x}from"./Line-Dgfgn_r0.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-C-Qdap86.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C4DL3ybz.js";import"./get-DleaNqK5.js";import"./CartesianAxis-CrsouhUm.js";import"./Layer-CRSFQson.js";import"./Text-BEmQTkHG.js";import"./ZIndexLayer-DUlP2W9e.js";import"./index-1fhb19Rb.js";import"./index-CaLsCO79.js";import"./Label-BAqIxeys.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CCOI8frb.js";import"./redux-toolkit.esm-BZX0tr8e.js";import"./types-Hb2DYnXt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C_JI-UEZ.js";import"./index-BzAB-CPY.js";import"./index-DnYuFd0J.js";import"./tags-DEgQpUev.js";import"./axisSelectors-BhaTcKSs.js";import"./RechartsWrapper-Bo5hHSF6.js";import"./index-20-QTE1-.js";import"./fillDefinitions-CCvaCytZ.js";import"./CartesianChart-DTDcxvoU.js";import"./chartDataContext-CI86d71_.js";import"./CategoricalChart-DEy-o97x.js";import"./getRadiusAndStrokeWidthFromDot-rGJD8Yod.js";import"./Curve-n9C-wtq4.js";import"./step-BiyKUkmx.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CVSp02To.js";import"./dataEntryStyles-CjAPjED6.js";import"./ActivePoints-D82duBXn.js";import"./Dot-CgcHvNEp.js";import"./activeStyles-Oy7x7z-o.js";import"./Symbols-UNi2EuAI.js";import"./symbol-DTpHXndG.js";import"./ErrorBarContext-CVYvfAZl.js";import"./SetGraphicalItem-oFD7cs0X.js";import"./ActiveShapeUtils-DSuDYUj9.js";import"./useEffectiveDataKey-KManJDKP.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CROFWpS3.js";import"./Rectangle-DvdpvoEa.js";import"./util-Dxo8gN5i.js";import"./Sector-DUuhzKxp.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
