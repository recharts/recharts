import{R as e}from"./iframe-s0_rf7DW.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CQT3AvFN.js";import{R as h}from"./zIndexSlice-ClQZSm01.js";import{C as g}from"./ComposedChart-BFuKQUQi.js";import{L as x}from"./Line-aflU60U1.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BOksQlJB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BMPAgU1Q.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-Cz9CVMKx.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-BFCeX3_I.js";import"./index-BDRz3qNv.js";import"./index-Cxc_-QFc.js";import"./Layer-BI3ZjebK.js";import"./Text-C2IxLeCO.js";import"./ZIndexLayer-7z1IFK8v.js";import"./Label-BeCHlpuy.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-RRafStiz.js";import"./types-DU8iLrzR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CFVNfHf6.js";import"./index-CrYwCV7U.js";import"./index-mZIS-i6P.js";import"./axisSelectors-BoLTL0gn.js";import"./RechartsWrapper-DO0f9c_t.js";import"./index-DxxcpnVi.js";import"./fillDefinitions-BMcMykjQ.js";import"./CartesianChart-ILYAqc1h.js";import"./chartDataContext-DQuRaVoy.js";import"./CategoricalChart-CFh0YvgB.js";import"./getMaxDotSize-CAjc9k3p.js";import"./dataEntryStyles-BxMnQaaZ.js";import"./Curve-DRZECk9a.js";import"./step-Bgc8metr.js";import"./path-BBMZd4YL.js";import"./useAnimationId-I-VaF6qS.js";import"./ActivePoints-BIkOUXmn.js";import"./Dot-CmpL73fK.js";import"./Symbols-B7D9V_vJ.js";import"./symbol-BDIP0fYt.js";import"./activeStyles-B_hFqDL2.js";import"./ErrorBarContext-2Y3zQM6q.js";import"./SetGraphicalItem-ZGG7Le43.js";import"./ActiveShapeUtils-CY3-kOUW.js";import"./useEffectiveDataKey-DaDHvW15.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-4WYHDzSK.js";import"./Rectangle-C1QrYNsO.js";import"./util-Dxo8gN5i.js";import"./Sector-BXv3CMe5.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
