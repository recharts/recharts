import{R as e}from"./iframe-C6c2jB4L.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BV5skYy-.js";import{R as h}from"./zIndexSlice-Drbx3gdw.js";import{C as g}from"./ComposedChart-B6sj2API.js";import{L as x}from"./Line-Dpv2sP-6.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-DIfnJUoF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DCJT5tWV.js";import"./get-DleaNqK5.js";import"./CartesianAxis-DBHkuRjx.js";import"./Layer-CvvpFbTz.js";import"./Text-BLN3vRfk.js";import"./ZIndexLayer-Bnuxg1fH.js";import"./index-BuVqOJyZ.js";import"./index-BtI3Y_pd.js";import"./Label-DOo6hl5R.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cvkhr-wI.js";import"./redux-toolkit.esm-B3JShQKA.js";import"./types-CHsuTjVX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CnqHBqft.js";import"./index-C5bCkZjo.js";import"./index-B_K7h5Kd.js";import"./axisSelectors-CLHnrIg0.js";import"./RechartsWrapper-Dm2VbmvO.js";import"./index-C_JL4zJl.js";import"./fillDefinitions-BxT4sisq.js";import"./CartesianChart-DiZB4bf9.js";import"./chartDataContext-BmiG-PGw.js";import"./CategoricalChart-ksm0bf4F.js";import"./getRadiusAndStrokeWidthFromDot-C5TaQXZi.js";import"./Curve-DxVaUYo0.js";import"./step-wcU5vJvd.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-QrclTCEk.js";import"./useAnimationId-De3l1H8l.js";import"./dataEntryStyles-DdYHwsXU.js";import"./ActivePoints-Db8dxwWk.js";import"./Dot-DWs2hkRh.js";import"./activeStyles-BaZfMbLL.js";import"./Symbols-d4YsiNiM.js";import"./symbol-BxX0emZa.js";import"./ErrorBarContext-CJvT4p0C.js";import"./SetGraphicalItem-CC1HnwJq.js";import"./ActiveShapeUtils-ZUFfzXWw.js";import"./useEffectiveDataKey-L4bOWji7.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-69oujqBf.js";import"./Rectangle-Br_LKn-m.js";import"./util-Dxo8gN5i.js";import"./Sector-CpE-eb4E.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
