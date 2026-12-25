import{R as e}from"./iframe-CvO4KeTy.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CCHbqT4f.js";import{R as h}from"./zIndexSlice-BLPGZr3L.js";import{C as g}from"./ComposedChart-CRFrNJtv.js";import{L as x}from"./Line-C7iP-osx.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-Cd3FhTf_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DytOu62W.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-Dy2zrpE0.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-BEijHpaz.js";import"./index-S7wRooJ4.js";import"./index-NTa-RnHb.js";import"./Layer-Bc6sTgOE.js";import"./Text-BBA0JZkL.js";import"./ZIndexLayer-DTt6FV5o.js";import"./Label-4x3ZemZx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-lMrzxL5e.js";import"./types-BsUsy9HC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C_bp24I8.js";import"./index-D90D__fh.js";import"./index-BlBYqT_N.js";import"./axisSelectors-F6U43QMH.js";import"./RechartsWrapper-Cjecp4az.js";import"./index-BaeC1_D6.js";import"./fillDefinitions-CEqi3W2d.js";import"./CartesianChart-BjbG9TI7.js";import"./chartDataContext-q2jXJMA5.js";import"./CategoricalChart-CkXlvuRW.js";import"./once-Cymp7K-m.js";import"./Curve-CCAS9Al8.js";import"./step-C_Zkz8Kk.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BBpUTVSG.js";import"./dataEntryStyles-KlD2Pyyf.js";import"./ActivePoints-DEMnp3s4.js";import"./Dot-B_Rv0csU.js";import"./Symbols-DNXq5-eg.js";import"./symbol-7LdyqS3p.js";import"./activeStyles-mCuXCc5R.js";import"./ErrorBarContext-0oa7VEq7.js";import"./SetGraphicalItem-BTGM4V8M.js";import"./useIsDotOffScreen-xytAkSUK.js";import"./ActiveShapeUtils-gDUi3Ura.js";import"./useEffectiveDataKey-6cy4j-u0.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bg8b9w-Y.js";import"./Rectangle-CPlco_AJ.js";import"./util-Dxo8gN5i.js";import"./Sector-Cav5e5CO.js";const It={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},qt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,qt as __namedExportsOrder,It as default};
