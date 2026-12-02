import{R as e}from"./iframe-CF5XyI75.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-Djp9JdQn.js";import{R as h}from"./zIndexSlice-CfrmGIeL.js";import{C as g}from"./ComposedChart-BMI9ZzT8.js";import{L as x}from"./Line-Nc4_tYHJ.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-CWBo5wWc.js";import{T as V}from"./Tooltip-BuJWeMG-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BMsIP2S6.js";import"./get-cmkoey9f.js";import"./CartesianAxis-DA0p1iMB.js";import"./Layer-hnVGZR9e.js";import"./Text-D55MujJ5.js";import"./ZIndexLayer-Bqnx97DK.js";import"./index-NFvLwr7T.js";import"./index-BLYVAxgf.js";import"./Label-CBzxLBfr.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DaPeXlce.js";import"./redux-toolkit.esm-ESRbyCM1.js";import"./types-V6DEH4uW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CYd15fzz.js";import"./index-BbzB167O.js";import"./index-DcMF2teG.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-DOx5VTS_.js";import"./RechartsWrapper-C0TwWZGX.js";import"./index-Drn2wu1D.js";import"./fillDefinitions-kwwI7QDD.js";import"./CartesianChart-TKw9U7KK.js";import"./chartDataContext-Obn8tbtj.js";import"./CategoricalChart-U2CAnpjK.js";import"./getRadiusAndStrokeWidthFromDot-DvGNgLrk.js";import"./Curve-CGQPy5Gc.js";import"./step-CxESgOY9.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Bad01wV9.js";import"./dataEntryStyles-C0Sjrwtk.js";import"./ActivePoints-C7IX_AFy.js";import"./Dot-UuY9XIID.js";import"./activeStyles-BfQERbuF.js";import"./useAnimationId-CLkGj-D_.js";import"./Symbols-ChKPAoQT.js";import"./symbol-Du9i6XtK.js";import"./ErrorBarContext-GcG1XJAv.js";import"./SetGraphicalItem-UwIJEjn1.js";import"./ActiveShapeUtils-CivWTDfY.js";import"./useEffectiveDataKey-BVjkEsr5.js";import"./getUniqPayload-BZf4-rEy.js";import"./uniqBy-eJ7v-S1q.js";import"./iteratee-CN3kJSjZ.js";import"./isArguments-D_mRQkS-.js";import"./Cross-lNdOhvgh.js";import"./Rectangle-Cw7mds1g.js";import"./util-Dxo8gN5i.js";import"./Sector-12if7HFQ.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
