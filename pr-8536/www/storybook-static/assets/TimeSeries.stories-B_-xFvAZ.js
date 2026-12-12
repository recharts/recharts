import{R as e}from"./iframe-Cl8ahVzh.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BBLH4e-N.js";import{R as h}from"./zIndexSlice-wGXXZMhr.js";import{C as g}from"./ComposedChart-Sd6BEIwc.js";import{L as x}from"./Line-CziizZg0.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-xlbs0XT1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dtt17sD1.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-B6aMLmTU.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-DQmn9LHK.js";import"./index-0XSO-96B.js";import"./index-CuAgs42p.js";import"./Layer-BdKtCQBN.js";import"./Text-Ne_6Fc6s.js";import"./ZIndexLayer-CSqe0lxP.js";import"./Label-CWVszOgI.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D4evIT1j.js";import"./types-Cv2Rthn_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CNK9q0dq.js";import"./index-BZ0ysW9p.js";import"./index-J29_SwE5.js";import"./axisSelectors-BVR3MIK4.js";import"./RechartsWrapper-DrOP0iCy.js";import"./index-BI9YfXo3.js";import"./fillDefinitions-CozX01Ls.js";import"./CartesianChart-F1XMJloG.js";import"./chartDataContext-sSAGHY-O.js";import"./CategoricalChart-nyx6s0D7.js";import"./getRadiusAndStrokeWidthFromDot-BmMUmE9H.js";import"./Curve-CkNahZfS.js";import"./step-CKCVYll_.js";import"./path-BBMZd4YL.js";import"./useAnimationId-kw2uBcLp.js";import"./dataEntryStyles-DXlfGFQS.js";import"./ActivePoints--70uDyfw.js";import"./Dot-BIxnMTSP.js";import"./activeStyles-DP6MNN7L.js";import"./Symbols-CytBByR4.js";import"./symbol-CjskKX_U.js";import"./ErrorBarContext-BCBEkvtq.js";import"./SetGraphicalItem-IxpxssEk.js";import"./ActiveShapeUtils-B0NxzrzT.js";import"./useEffectiveDataKey-BBlWQMLo.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DytAORad.js";import"./Rectangle-B6LPhNlz.js";import"./util-Dxo8gN5i.js";import"./Sector-B98aawjw.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
