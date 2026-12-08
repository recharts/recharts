import{R as e}from"./iframe-DuznBmXJ.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-B4EWql2F.js";import{R as h}from"./zIndexSlice-B-VWaANw.js";import{C as g}from"./ComposedChart-RcifMlrl.js";import{L as x}from"./Line-CJuIW4mn.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Bt6_Dju8.js";import{T as V}from"./Tooltip-gSKNzMWI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-68bRFYiJ.js";import"./get-cmkoey9f.js";import"./CartesianAxis-DPUPk0N8.js";import"./Layer-CzUgFq5Z.js";import"./Text-6KLHsc08.js";import"./ZIndexLayer-C5glvk57.js";import"./index-DE5G51e7.js";import"./index-CFs1FYJA.js";import"./Label-ReAE7ceX.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DsN9xP2F.js";import"./redux-toolkit.esm-DhVK2rcn.js";import"./types-DFQDuy-C.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DjS0P7KU.js";import"./index-4KvPY20m.js";import"./index-DCq1LPDV.js";import"./axisSelectors-budk_OOT.js";import"./RechartsWrapper-C3GwGo3I.js";import"./index-CAhOL3hk.js";import"./fillDefinitions-O6icsZAM.js";import"./CartesianChart-DuHmtPqk.js";import"./chartDataContext-D6VqC7vo.js";import"./CategoricalChart-DdlgMLPk.js";import"./getRadiusAndStrokeWidthFromDot-BcjN-XXZ.js";import"./Curve-C6NOWXmM.js";import"./step-D_-2enQl.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Cu7w789F.js";import"./useAnimationId-BTUCrktk.js";import"./dataEntryStyles-DuJMscG2.js";import"./ActivePoints-BUqKyT8q.js";import"./Dot-CFW_ly3O.js";import"./activeStyles-Dn_EGORr.js";import"./Symbols-DwBLtkmY.js";import"./symbol-3pC7BsIl.js";import"./ErrorBarContext-u4EHRW61.js";import"./SetGraphicalItem-CB9WC7S7.js";import"./ActiveShapeUtils-DuHfxl2_.js";import"./useEffectiveDataKey-CRNkNcSV.js";import"./getUniqPayload-Bd8t25fp.js";import"./uniqBy-CjNYg6hB.js";import"./iteratee-DabBRMdD.js";import"./isArguments-DjVbbG0R.js";import"./Cross-BeJic1S1.js";import"./Rectangle-BCD9hKLu.js";import"./util-Dxo8gN5i.js";import"./Sector-DCZnd1f4.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
