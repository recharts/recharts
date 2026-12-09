import{R as e}from"./iframe-B4WfrjV5.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-B7_PHHZk.js";import{R as h}from"./zIndexSlice-CWe5rCWv.js";import{C as g}from"./ComposedChart-SprGm_O2.js";import{L as x}from"./Line-BFukzsRC.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BY_v75Iu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CJmHMrgT.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-vTnq081W.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-DHsH327o.js";import"./index-UNjRWFBI.js";import"./index-C9vhLp4N.js";import"./Layer-3wc27d0N.js";import"./Text-Dag8ZN0S.js";import"./ZIndexLayer-BwgFtwUe.js";import"./Label-5usoDu6Z.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-zvW0-rq8.js";import"./types-BwUXfe61.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Ci86WYqC.js";import"./index-3Vg8AqYe.js";import"./index-B039vTyP.js";import"./axisSelectors-cvDb3B3g.js";import"./RechartsWrapper-CtpdI4G4.js";import"./index-D8qeFt8k.js";import"./fillDefinitions-BvevSOv6.js";import"./CartesianChart-C3ss0-gY.js";import"./chartDataContext-DNGGLmMS.js";import"./CategoricalChart-qbeU0GlY.js";import"./getRadiusAndStrokeWidthFromDot-B-105mTz.js";import"./Curve-CseR_iao.js";import"./step-BbZ6MB0o.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DbiIv3sy.js";import"./dataEntryStyles-D_YNvkPY.js";import"./ActivePoints-C0PdZ3il.js";import"./Dot-yBVvuEgF.js";import"./activeStyles-5nq0w7MA.js";import"./Symbols-CqZMlCzu.js";import"./symbol-BdRSspEG.js";import"./ErrorBarContext-Ny7ZfhJC.js";import"./SetGraphicalItem-BAtMz9q-.js";import"./ActiveShapeUtils-C1GWpz8f.js";import"./useEffectiveDataKey-CcTJwG_X.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bs94lOYx.js";import"./Rectangle-9ghEYqAu.js";import"./util-Dxo8gN5i.js";import"./Sector-CZghQzTS.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
