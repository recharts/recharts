import{R as e}from"./iframe-C1pyCcch.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DbGKR5lJ.js";import{R as h}from"./zIndexSlice-C1Rae6p_.js";import{C as g}from"./ComposedChart-hvl3RjCO.js";import{L as x}from"./Line-CHDuXIua.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-BgGxxXYf.js";import{T as V}from"./Tooltip-Bm1-NHnF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B9BYL8n2.js";import"./get-cmkoey9f.js";import"./CartesianAxis-C6DwUoyV.js";import"./Layer-5cMTCIQJ.js";import"./Text-DjKep7uN.js";import"./ZIndexLayer-6aXinCzo.js";import"./index-DdM3JE5G.js";import"./index-6DTGJq-f.js";import"./Label-D3sKffMs.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CJHjZ6_1.js";import"./redux-toolkit.esm-DTYrOhyA.js";import"./types-DaZ4GUcu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DSXOejuw.js";import"./index-ewBaUhQx.js";import"./index-Dv59JsV_.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-DmJv5GRZ.js";import"./RechartsWrapper-Db61tT9C.js";import"./index-mEALMvEY.js";import"./fillDefinitions-PVivm0Ye.js";import"./CartesianChart-D_dG8ovf.js";import"./chartDataContext-1Yfghd8A.js";import"./CategoricalChart-wnpAiOSE.js";import"./getRadiusAndStrokeWidthFromDot-BPQzf5Li.js";import"./Curve-CONY8P7G.js";import"./step-DabfiJD7.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CSft-vj7.js";import"./dataEntryStyles-D53-tWl_.js";import"./ActivePoints-htw3t2Vk.js";import"./Dot-DUFuEupD.js";import"./activeStyles-cmFRM3YF.js";import"./useAnimationId-DVsXdOj1.js";import"./Symbols-DRQa9dOI.js";import"./symbol-BqThsJOl.js";import"./ErrorBarContext-DOVXvIf5.js";import"./SetGraphicalItem-Bg0pJjJC.js";import"./ActiveShapeUtils-CyGHN45S.js";import"./useEffectiveDataKey-D04ka6FV.js";import"./getUniqPayload-R27AfW-j.js";import"./uniqBy-BRNjVREl.js";import"./iteratee-CCe2yW3b.js";import"./isArguments-D_mRQkS-.js";import"./Cross-B1L628eA.js";import"./Rectangle-AxZLOgkJ.js";import"./util-Dxo8gN5i.js";import"./Sector-9t4dF78Z.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
