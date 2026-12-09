import{R as e}from"./iframe-Duadgy9c.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DmA6oJYl.js";import{R as h}from"./zIndexSlice-YHdPWa9w.js";import{C as g}from"./ComposedChart-Cr0K6mYb.js";import{L as x}from"./Line-C9DwVe50.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-C-dCl3Di.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BSpXD4j9.js";import"./get-DleaNqK5.js";import"./CartesianAxis-BWGy6psR.js";import"./Layer-TtE_hWzj.js";import"./Text-B0bNrRmT.js";import"./ZIndexLayer-DY_BdW3X.js";import"./index-DsC9h8b6.js";import"./index-Jcz6kq28.js";import"./Label-DrrbQ9Xt.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BlToL2c4.js";import"./redux-toolkit.esm-CkK4qGpA.js";import"./types-kQh3k8Ci.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-bNvKWVUW.js";import"./index-BDbIJgRO.js";import"./index-OFZZUq-6.js";import"./tags-DEgQpUev.js";import"./axisSelectors-DIbPO2e0.js";import"./RechartsWrapper-CixAe_6G.js";import"./index-C3FiRBfF.js";import"./fillDefinitions-C6HgwBxT.js";import"./CartesianChart-Dt1f-FZ7.js";import"./chartDataContext-CCGeQZby.js";import"./CategoricalChart-D7ydXVNb.js";import"./getRadiusAndStrokeWidthFromDot-CEqcZiXl.js";import"./Curve-B_OSE1oW.js";import"./step-DfDGhLBD.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CZ4aGbd6.js";import"./dataEntryStyles-k1rJNBZr.js";import"./ActivePoints-DjxEH_MG.js";import"./Dot-ow2zJlOn.js";import"./activeStyles-CKyQssgK.js";import"./Symbols-72MNJRq_.js";import"./symbol-XB7btxz8.js";import"./ErrorBarContext-B6-Jun_Z.js";import"./SetGraphicalItem-Buw32p1P.js";import"./ActiveShapeUtils-DPbkBMae.js";import"./useEffectiveDataKey-B-Wt_SqC.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CfOc5Jc2.js";import"./Rectangle-DSTj7zXg.js";import"./util-Dxo8gN5i.js";import"./Sector-8JFuYtP9.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
