import{R as e}from"./iframe-DuAyNm1K.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-kMitdb1l.js";import{R as h}from"./zIndexSlice-CP3MoM8z.js";import{C as g}from"./ComposedChart-DlOWasSJ.js";import{L as x}from"./Line-DDZxqU0L.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-C9DfUuAu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bue2f2x6.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-B6BKAtZn.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-CbSrJKB6.js";import"./index-Bfzqe5_n.js";import"./index-CjyYuz9O.js";import"./Layer-BUidkAQR.js";import"./Text-B81yGJgP.js";import"./ZIndexLayer-opH3zh86.js";import"./Label-BG0sEBzK.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-JJSreeeT.js";import"./types-iLWepYkm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DmniwXw5.js";import"./index-BbstxesM.js";import"./index-DD3dXyjw.js";import"./axisSelectors-DHwWGFIi.js";import"./RechartsWrapper-Zuxoc6d3.js";import"./index-DRUKo1Q8.js";import"./fillDefinitions-C26FTl7v.js";import"./CartesianChart-DDrZ6voJ.js";import"./chartDataContext-DlQfdss8.js";import"./CategoricalChart-ZWKITlFJ.js";import"./getRadiusAndStrokeWidthFromDot-BsyvVc7D.js";import"./Curve-Cd7w8_kJ.js";import"./step-J-OG9z_U.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Bf4GC6Sw.js";import"./dataEntryStyles-DRuUEw6j.js";import"./ActivePoints-CpJ5IqZ5.js";import"./Dot-Qe1qTRcr.js";import"./activeStyles-oWhuhsAj.js";import"./Symbols-Cps6XVdX.js";import"./symbol-CqlaZ00T.js";import"./ErrorBarContext-Ca_vrW_J.js";import"./SetGraphicalItem-DFvWloCj.js";import"./ActiveShapeUtils-D8CR-iv2.js";import"./useEffectiveDataKey-Bl2BtARS.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CXc9OhYT.js";import"./Rectangle-BPrqH6L6.js";import"./util-Dxo8gN5i.js";import"./Sector-CFVRkI_O.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
