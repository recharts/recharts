import{R as e}from"./iframe-D_UA44Z2.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-Dg8S25q3.js";import{R as h}from"./zIndexSlice-DoSFAE0d.js";import{C as g}from"./ComposedChart-B0wSXRgi.js";import{L as x}from"./Line-DcgfGDtZ.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BY54YZMe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLhmCv1Y.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-DNUlN8Sy.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-CeCSWYzl.js";import"./index-ByT82Mrl.js";import"./index-D2ehUiTp.js";import"./Layer-Djbc_qRc.js";import"./Text-Boim-d--.js";import"./ZIndexLayer-Cs0U52je.js";import"./Label-CTVwOPyt.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-1RieWhVB.js";import"./types-B_1pufCo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C-uSUFlz.js";import"./index-Cl87krNN.js";import"./index-DeXrKu_J.js";import"./axisSelectors-DTNVJueF.js";import"./RechartsWrapper-Bja_bOSm.js";import"./index-xE9BX1bT.js";import"./fillDefinitions-ByJMsADx.js";import"./CartesianChart-xK7sWv1b.js";import"./chartDataContext-CaS1VbVn.js";import"./CategoricalChart-CAioWxUE.js";import"./useIsDotOffScreen-ByRS6iVD.js";import"./dataEntryStyles-Bzb-q3SF.js";import"./Curve-BouWf1xl.js";import"./step-BjHa7gCY.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BfpDi-C-.js";import"./ActivePoints-f_qYNmqD.js";import"./Dot-EdsNWkAG.js";import"./Symbols-DZdOPuyF.js";import"./symbol-BNUGaA7i.js";import"./activeStyles-CrB5oCJ3.js";import"./ErrorBarContext-BZaYP9w4.js";import"./SetGraphicalItem-BgiTUnlM.js";import"./ActiveShapeUtils-irXaKbqx.js";import"./useEffectiveDataKey-CsbQoN04.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-2idRI0yV.js";import"./Rectangle-C9UMlO9M.js";import"./util-Dxo8gN5i.js";import"./Sector-COk4plk2.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
