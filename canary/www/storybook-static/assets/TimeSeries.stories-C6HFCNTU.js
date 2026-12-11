import{R as e}from"./iframe-DEGog6Sy.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DEEw2aip.js";import{R as h}from"./zIndexSlice-BZNesHFe.js";import{C as g}from"./ComposedChart-CRzQAw6w.js";import{L as x}from"./Line-CibqgY5f.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-D933TyUf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ChWqVELY.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-Bk862-gQ.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-Be1J_UOq.js";import"./index-uphHZ_U5.js";import"./index-DuxwfOOd.js";import"./Layer-YZgL1PQ9.js";import"./Text-737nv4RA.js";import"./ZIndexLayer-8MyzGMBM.js";import"./Label-BfBjz84R.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BmGXggnm.js";import"./types-Cd2ftf34.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-MotRMQqI.js";import"./index-BukAoiK1.js";import"./index-Czy1idlt.js";import"./axisSelectors-DSP5KzFc.js";import"./RechartsWrapper-DTYbUwup.js";import"./index-BAgYckhG.js";import"./fillDefinitions-Dt6wS0Y5.js";import"./CartesianChart-CWI-lp9e.js";import"./chartDataContext-Bzi1Edfp.js";import"./CategoricalChart-BO73n96D.js";import"./getRadiusAndStrokeWidthFromDot-D0wK3f9z.js";import"./Curve-4aYIwpcs.js";import"./step-DFKql3Yj.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DKBReZBE.js";import"./dataEntryStyles-C2F8TMIn.js";import"./ActivePoints-CW6ibmjQ.js";import"./Dot-DXFradZq.js";import"./activeStyles-BTR3bmBv.js";import"./Symbols-8seA2ZHm.js";import"./symbol-BRfCX2-e.js";import"./ErrorBarContext-DsO-BB9L.js";import"./SetGraphicalItem-5R4GfY1z.js";import"./ActiveShapeUtils-2Nk5vnOI.js";import"./useEffectiveDataKey-BTBWDJNP.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DB1EV7hL.js";import"./Rectangle-DypIp7pB.js";import"./util-Dxo8gN5i.js";import"./Sector-BMnZIIag.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
