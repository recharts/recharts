import{R as e}from"./iframe-B-V58is5.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-lvsf776u.js";import{R as h}from"./zIndexSlice-CAV3oWw7.js";import{C as g}from"./ComposedChart-C2v7FanK.js";import{L as x}from"./Line-DaZS6no-.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BFlGrR1O.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Btxs2YTM.js";import"./get-DleaNqK5.js";import"./CartesianAxis-O2-fFzcH.js";import"./Layer-C_cS4bYV.js";import"./Text-Ts1WnO2x.js";import"./ZIndexLayer-rQY6Uf3k.js";import"./index-GVNtTVVW.js";import"./index-BFXpDljf.js";import"./Label-DGDfwhds.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-miXdMj3J.js";import"./redux-toolkit.esm-Cp9IX2Zg.js";import"./types-Cflv2m62.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BsCZstQ_.js";import"./index-BMVmFOX5.js";import"./index-Bq6spHqV.js";import"./tags-DEgQpUev.js";import"./axisSelectors-BfBDUKvf.js";import"./RechartsWrapper-UiBj3DHa.js";import"./index-Bjw6iaOh.js";import"./fillDefinitions-CG9jMRiW.js";import"./CartesianChart-CewrGy0w.js";import"./chartDataContext-CsQLPS3w.js";import"./CategoricalChart-DgVbShgo.js";import"./getRadiusAndStrokeWidthFromDot-B-sc7QrB.js";import"./Curve-B87m-Sz0.js";import"./step-CYo3k1eb.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CCYGuuR0.js";import"./useAnimationId-seCtbb7_.js";import"./dataEntryStyles-BRQlwXs9.js";import"./ActivePoints-DVaOKY0s.js";import"./Dot-CQGVQx69.js";import"./activeStyles-Bi2q7YwG.js";import"./Symbols-BBqAkQU2.js";import"./symbol-DUmGgNXq.js";import"./ErrorBarContext-PaS8LAiF.js";import"./SetGraphicalItem-CS_QjJgg.js";import"./ActiveShapeUtils-DL5-XE7B.js";import"./useEffectiveDataKey-Bzmv3ucO.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CYsbjcgd.js";import"./Rectangle-vR5SgUIL.js";import"./util-Dxo8gN5i.js";import"./Sector-DpRqrtGT.js";const It={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},qt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,qt as __namedExportsOrder,It as default};
