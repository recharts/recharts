import{R as e}from"./iframe-B4e8_k8Z.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BYsLajHC.js";import{R as h}from"./zIndexSlice-CdlBxSeW.js";import{C as g}from"./ComposedChart-CHmLa6XG.js";import{L as x}from"./Line-97PvnYVA.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-C5NX7GHh.js";import{T as V}from"./Tooltip-D_f-lpUa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgemFMKB.js";import"./get-cmkoey9f.js";import"./CartesianAxis-CqyG1uVc.js";import"./Layer-Ba4bblTP.js";import"./Text-0crEHsOY.js";import"./ZIndexLayer-CBibagxX.js";import"./index-iIR_zHwd.js";import"./index-DpFMyQ87.js";import"./Label-DK8EA1j0.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-6whLT6Mp.js";import"./redux-toolkit.esm-Dhm7iTLn.js";import"./types-efI9PxDn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BCxo11J8.js";import"./index-CcYi9a6Y.js";import"./index-D96XhJbk.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-Br9S66F8.js";import"./RechartsWrapper-CKHh1376.js";import"./index-D2WG-wpD.js";import"./fillDefinitions-D5qW5ZdU.js";import"./CartesianChart-HAClk8o5.js";import"./chartDataContext-CxatgtEH.js";import"./CategoricalChart-BE7flgFR.js";import"./getRadiusAndStrokeWidthFromDot-WPPXHgvB.js";import"./Curve-BpAXyjK6.js";import"./step-BNvFNA-I.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-B2_tsgt1.js";import"./dataEntryStyles-DYAHFhb6.js";import"./ActivePoints-Be-g7KLI.js";import"./Dot-AIh2C5oJ.js";import"./activeStyles-BzeVopT9.js";import"./useAnimationId-Dm8jPfkV.js";import"./Symbols-DQ_wxBQu.js";import"./symbol-Bkvv5tWw.js";import"./ErrorBarContext-CmEF10v0.js";import"./SetGraphicalItem-CE_nEu8n.js";import"./ActiveShapeUtils-D-JFQi7z.js";import"./useEffectiveDataKey-txqzgvTQ.js";import"./getUniqPayload-C_16YJ9-.js";import"./uniqBy-CLE_7zQF.js";import"./iteratee-BEJbGocR.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DNe7fAo9.js";import"./Rectangle-DdgYYmhH.js";import"./util-Dxo8gN5i.js";import"./Sector-VO2GY_Lv.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
