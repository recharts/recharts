import{R as e}from"./iframe-VOe1nMuu.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-D5hOizDw.js";import{R as h}from"./zIndexSlice-CUoPRfsy.js";import{C as g}from"./ComposedChart-DH06G7HR.js";import{L as x}from"./Line-CLJUa5JG.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-DhBzziK0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-fx7I8pib.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-Vjetyfr4.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-BHZwr-qF.js";import"./index-Dy6eY2V4.js";import"./index-BPjLXwh6.js";import"./Layer-159wcAB1.js";import"./Text-DQaELCIa.js";import"./ZIndexLayer-oHnQVygP.js";import"./Label-nPmSgcp8.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-vONKvU83.js";import"./types-DfmHYHpB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DlJXnHEo.js";import"./index-BSKXG_dp.js";import"./index-BfoO6L3h.js";import"./axisSelectors-CTNMWpEd.js";import"./RechartsWrapper-BKcG05ZG.js";import"./index-mJv4s4Jo.js";import"./fillDefinitions-Y2CF4siJ.js";import"./CartesianChart-c2lxqIlL.js";import"./chartDataContext-DVK_3D31.js";import"./CategoricalChart-Bb7jSQuF.js";import"./useIsDotOffScreen-bY7R_-io.js";import"./dataEntryStyles-w0cQEc8b.js";import"./Curve-CQmT_NHH.js";import"./step-BEcx5Euq.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CmuIejdS.js";import"./ActivePoints-DzMYRHaj.js";import"./Dot-BRQ6DUON.js";import"./Symbols-e4s0_Hp4.js";import"./symbol-DsaT1ahi.js";import"./activeStyles-Ddjk8B3W.js";import"./ErrorBarContext-BLyKgRUv.js";import"./SetGraphicalItem-CbpjkWJ-.js";import"./ActiveShapeUtils-BJH9ZYyS.js";import"./useEffectiveDataKey-CU62c4qm.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-HMrBz7Ra.js";import"./Rectangle-DT3qHF5Z.js";import"./util-Dxo8gN5i.js";import"./Sector-DUKRQkXG.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
