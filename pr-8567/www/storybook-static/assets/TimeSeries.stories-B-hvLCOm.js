import{R as e}from"./iframe-oNmM-53W.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DJeCVvM1.js";import{R as h}from"./zIndexSlice-CkBSb8D6.js";import{C as g}from"./ComposedChart-BlAvKu1m.js";import{L as x}from"./Line-BRL_WgcT.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BQaK_Ndw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CdOEG0B8.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-LGmcbH5M.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-DTdDgsXo.js";import"./index-DWVT5TUk.js";import"./index-Bbn-fQIE.js";import"./Layer-Cvu2YcsP.js";import"./Text-o_6iJ_6E.js";import"./ZIndexLayer-FFywd3yM.js";import"./Label-AmC0xs2v.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-COT5qunJ.js";import"./types-BZh8jxlK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CJCtjk0y.js";import"./index-JOyJnM2M.js";import"./index-AB-WhSIk.js";import"./axisSelectors-DdmP9FAk.js";import"./RechartsWrapper-CtpKzvWd.js";import"./index-D9euYToe.js";import"./fillDefinitions-BOjeUXRf.js";import"./CartesianChart-B7espF8B.js";import"./chartDataContext-Cb_EyGaI.js";import"./CategoricalChart-DyxC2e_O.js";import"./getRadiusAndStrokeWidthFromDot-BA6g2EF3.js";import"./Curve-DhS3xSQF.js";import"./step-DN44I0NL.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CqITdkeR.js";import"./dataEntryStyles-D0Kby7Bt.js";import"./ActivePoints-C96JVGjF.js";import"./Dot-B9owlaOM.js";import"./activeStyles-dnqImqsE.js";import"./Symbols-BqCPxzZC.js";import"./symbol-DAul6ecX.js";import"./ErrorBarContext-RNpgnVOM.js";import"./SetGraphicalItem-CyNXu8YZ.js";import"./ActiveShapeUtils-CwVgL7fW.js";import"./useEffectiveDataKey-Bw-1fs6Q.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DanzqbQO.js";import"./Rectangle-Du9PghVe.js";import"./util-Dxo8gN5i.js";import"./Sector-uxF7KvHt.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
