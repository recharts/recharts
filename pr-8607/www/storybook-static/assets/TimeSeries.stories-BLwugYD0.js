import{R as e}from"./iframe-CY4Z0_RA.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-nE41Rm65.js";import{R as h}from"./zIndexSlice-D2pY7E4H.js";import{C as g}from"./ComposedChart-CfKajTWX.js";import{L as x}from"./Line-CmnFA8As.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-Bke3FCOl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-m--B45hE.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-7L2NzYN4.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-C44__jzD.js";import"./index-Ej4RehL6.js";import"./index-DPYC6--v.js";import"./Layer-BDBljO_L.js";import"./Text-wKowEE15.js";import"./ZIndexLayer-D8ZHFKY5.js";import"./Label-RxhzHBvv.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-XDk_aKiL.js";import"./types-D0q14qsf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CfEhw_RR.js";import"./index-DYvLCm7o.js";import"./index-DMG5AlQO.js";import"./axisSelectors-l3Q36Ekl.js";import"./RechartsWrapper-zR0tgIma.js";import"./index-CcMIWzN2.js";import"./fillDefinitions-D0U4cR6f.js";import"./CartesianChart-DKYMSPmI.js";import"./chartDataContext-BVaPhQzM.js";import"./CategoricalChart-DVYLVC76.js";import"./getRadiusAndStrokeWidthFromDot-D1fEq0Js.js";import"./Curve-yv-gADZY.js";import"./step-D5lM4aVV.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BIYmaS9C.js";import"./dataEntryStyles-Bk06bQ8k.js";import"./ActivePoints-DraRhgUT.js";import"./Dot-CgpZwxTJ.js";import"./activeStyles-Cf1_gtoE.js";import"./Symbols-DQmahrbq.js";import"./symbol-Dkof8Q0d.js";import"./ErrorBarContext-DbONwNqj.js";import"./SetGraphicalItem-ToXDObS1.js";import"./ActiveShapeUtils-BiaOaI_n.js";import"./useEffectiveDataKey-xMYXK2mz.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BHsjmP7n.js";import"./Rectangle-ClGjJJNE.js";import"./util-Dxo8gN5i.js";import"./Sector-BZgFt-Ag.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
