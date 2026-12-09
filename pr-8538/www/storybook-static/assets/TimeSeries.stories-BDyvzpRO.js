import{R as e}from"./iframe-BaWePghn.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BdfL48BE.js";import{R as h}from"./zIndexSlice-CfRO-S9Y.js";import{C as g}from"./ComposedChart-DqrMJo_s.js";import{L as x}from"./Line-nNJ3tcP6.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BigEcp83.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bl-xNlGV.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-D8us7K50.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-D5g7anCQ.js";import"./index-CjdXJ58J.js";import"./index-C71hoTzR.js";import"./Layer-Do24uaVI.js";import"./Text-DXqqgCui.js";import"./ZIndexLayer-BQ3fltsE.js";import"./Label-DkpCiO6i.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D_klA-zj.js";import"./types-CIqa_FxH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-1xkMIEYJ.js";import"./index-XKtSshUy.js";import"./index-BLVCO4mk.js";import"./axisSelectors-C4uEQ9w-.js";import"./RechartsWrapper-DbEoIF6y.js";import"./index-B_K9MOrh.js";import"./fillDefinitions-DDK0n2TX.js";import"./CartesianChart-D5l2_28b.js";import"./chartDataContext-CQc3HbD0.js";import"./CategoricalChart-eBc3r1cd.js";import"./getRadiusAndStrokeWidthFromDot-pHJWk54p.js";import"./Curve-4SUb7nw4.js";import"./step-BJ7kuN8L.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DdX0TqDq.js";import"./dataEntryStyles-CF0PTCEp.js";import"./ActivePoints-B6_nm5F1.js";import"./Dot-BBss6VWu.js";import"./activeStyles-CZToLsx4.js";import"./Symbols-Mbb_aacj.js";import"./symbol-6Ae1__d4.js";import"./ErrorBarContext-BCb_c76K.js";import"./SetGraphicalItem-DND1--Nu.js";import"./ActiveShapeUtils-BezdXoKb.js";import"./useEffectiveDataKey-C-mfynx5.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C0X1627J.js";import"./Rectangle-hF29T7o-.js";import"./util-Dxo8gN5i.js";import"./Sector-CYYCW9ZI.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
