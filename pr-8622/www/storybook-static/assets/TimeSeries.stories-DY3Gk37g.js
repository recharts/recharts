import{R as e}from"./iframe-C8WzLcL-.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BfPi4vDZ.js";import{R as h}from"./zIndexSlice-Bi3YIPUw.js";import{C as g}from"./ComposedChart-D8jSx7oK.js";import{L as x}from"./Line-sOl4RooF.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-AFBERMKl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-OfTJDugL.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-dwzG4X9-.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-h9QZuGwu.js";import"./index-C1GVWbHL.js";import"./index-C44M9mNB.js";import"./Layer-CWrj9N4-.js";import"./Text-CcOKgK42.js";import"./ZIndexLayer-BtFBmlxY.js";import"./Label-BW7OeOik.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DUzTCmfg.js";import"./types-Dka_elXD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DnJAWOGi.js";import"./index-BOEw3_g-.js";import"./index-Bse_8bc5.js";import"./axisSelectors-CYGUEtF-.js";import"./RechartsWrapper-CyWDYFc3.js";import"./index-CV6zTzNI.js";import"./fillDefinitions-BOfLsW5H.js";import"./CartesianChart-BUZ4UiGb.js";import"./chartDataContext-B4KdTtal.js";import"./CategoricalChart-Bsbsh5q7.js";import"./getRadiusAndStrokeWidthFromDot-BOxSj4mj.js";import"./Curve-DLvDaZW2.js";import"./step-CPJg15Rk.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BZT5DK83.js";import"./dataEntryStyles-CyDt4jHV.js";import"./ActivePoints-Dw6pfexp.js";import"./Dot-CkTegHCm.js";import"./activeStyles-BV0d9NUc.js";import"./Symbols-CW_hReEf.js";import"./symbol-BHGaigaq.js";import"./ErrorBarContext-CIpcSVVB.js";import"./SetGraphicalItem-0IC_yqP0.js";import"./ActiveShapeUtils-Ta8sS03S.js";import"./useEffectiveDataKey-mjrY4sxR.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-V-4WGGaC.js";import"./Rectangle-BurShZ1y.js";import"./util-Dxo8gN5i.js";import"./Sector-BtZxHkH_.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
