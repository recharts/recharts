import{R as e}from"./iframe-BDUySw3l.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CX-QUZ7Y.js";import{R as h}from"./zIndexSlice-C_7lh4Wg.js";import{C as g}from"./ComposedChart-jxQq1ouO.js";import{L as x}from"./Line-BkKyCkxy.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-BjeBO0kv.js";import{T as V}from"./Tooltip-B_Pt45iq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-0ixHxf-H.js";import"./get-CjriyByo.js";import"./CartesianAxis-CVT2cKtG.js";import"./Layer-DX0__FGy.js";import"./Text-COP-V1xI.js";import"./ZIndexLayer-C9j5wzfP.js";import"./index-C3A0Hel3.js";import"./index-Bicijyr7.js";import"./Label-Cewph50D.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DPMdXmRJ.js";import"./redux-toolkit.esm-Cuc3oFEO.js";import"./types-BcKpTTNY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DbsvDVCB.js";import"./index-TfJUFk4G.js";import"./index-CdtIHqi9.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-CZ3mCvOT.js";import"./RechartsWrapper-BKr-0e-0.js";import"./index-CZ831hkK.js";import"./fillDefinitions-DlgJFpTY.js";import"./CartesianChart-B_S3e74e.js";import"./chartDataContext-Ce1u7xqP.js";import"./CategoricalChart-Kvl-3GNt.js";import"./getRadiusAndStrokeWidthFromDot-BMinBdEQ.js";import"./Curve-BtBvSyLp.js";import"./step-D65avHj8.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BTL3x1QF.js";import"./dataEntryStyles-Bn22RWUr.js";import"./ActivePoints-BqkDH-Mz.js";import"./Dot-CwcBIEHO.js";import"./activeStyles-BBA4_076.js";import"./useAnimationId-CowmPo_3.js";import"./Symbols-DzSUr-xx.js";import"./symbol-CUcg_d0w.js";import"./ErrorBarContext-BdXZMntr.js";import"./SetGraphicalItem-Dg2cDIj_.js";import"./ActiveShapeUtils-CYOwct-O.js";import"./useEffectiveDataKey-BAm2IhW-.js";import"./getUniqPayload-BjERMMpr.js";import"./uniqBy-BLl_JSKT.js";import"./iteratee-D0sXUiy3.js";import"./isArguments-yB-y1yaH.js";import"./Cross-PDl3rvJt.js";import"./Rectangle-Cy8oPiiH.js";import"./util-Dxo8gN5i.js";import"./Sector-hMhEoBlV.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
