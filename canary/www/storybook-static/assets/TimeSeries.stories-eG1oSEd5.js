import{R as e}from"./iframe-Csn-K9_6.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BQkIhLz_.js";import{R as h}from"./zIndexSlice-DJvDNEjw.js";import{C as g}from"./ComposedChart-C6vewwcV.js";import{L as x}from"./Line-CtomJM8b.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-DwZz-8gK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dae3VA7E.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-D-KUAxd3.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-Bja46RsQ.js";import"./index-7fTf_6iC.js";import"./index-B83TkoGo.js";import"./Layer-j6zdgyMk.js";import"./Text-COkWlUoF.js";import"./ZIndexLayer-81pA5aqX.js";import"./Label-D7Zeoa44.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Y7aZOmMz.js";import"./types-6T21v-O7.js";import"./getTicks-CtQvUR8m.js";import"./zoomAnimationRegistry-CQ5Ocw8x.js";import"./renderedTicksSlice-z11cHlNs.js";import"./index-9s0k_gSh.js";import"./index-9sB9T97Q.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-CtVsR7p-.js";import"./RechartsWrapper-zIvkgIn-.js";import"./index-AjbDnUg_.js";import"./fillDefinitions-BWJbz9ua.js";import"./CartesianChart-DuRrafbW.js";import"./chartDataContext-zvFvQj3l.js";import"./CategoricalChart-CRbeDGOm.js";import"./once-Cymp7K-m.js";import"./Curve-n0GeO2bB.js";import"./step-CMKZE1Z9.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DDslpo8V.js";import"./dataEntryStyles-C6G9NFG6.js";import"./ActivePoints-BWAXs8J7.js";import"./Dot-DEugqNQ1.js";import"./Symbols-CXL1UBa2.js";import"./symbol-3jeWlR2z.js";import"./activeStyles-BYyenTz7.js";import"./ErrorBarContext-Cko8x3Tw.js";import"./SetGraphicalItem-Dccv_BKq.js";import"./useIsDotOffScreen-DEacV7xJ.js";import"./ActiveShapeUtils-D7IrUEXg.js";import"./useEffectiveDataKey-U-2-XE7f.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CZHafF4M.js";import"./Rectangle-BJlwLFn9.js";import"./util-Dxo8gN5i.js";import"./Sector-BQ4M0vha.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
