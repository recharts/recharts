import{R as e}from"./iframe-CyXca7uZ.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-Bp0dZpyz.js";import{R as h}from"./zIndexSlice-cBNp_1Al.js";import{C as g}from"./ComposedChart-BEc9pa6W.js";import{L as x}from"./Line-DWHu3I4m.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BsdqXS0G.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-oLZPiW0R.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-C8TxjAoV.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-DHSXzuIJ.js";import"./index-DDW9Caoa.js";import"./index-1pt2_A0w.js";import"./Layer-DvQ9Ianf.js";import"./Text-G_1DxcV9.js";import"./ZIndexLayer-Bg3iQjMB.js";import"./Label-DPDfbe_w.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-dBEbGTcU.js";import"./types-hWD8Lya1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BKpumRIA.js";import"./index-B7qC11tx.js";import"./index--RuheH4G.js";import"./axisSelectors-ZYxGY_UC.js";import"./RechartsWrapper-DWaKDzz1.js";import"./index-BN9vrIg3.js";import"./fillDefinitions-CeSRIWKA.js";import"./CartesianChart-CMSSiAQ5.js";import"./chartDataContext-zjdnhRJX.js";import"./CategoricalChart-Bh_Ie5Da.js";import"./once-Cymp7K-m.js";import"./Curve-CQg2oLWp.js";import"./step-Co_krgXv.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DaIufYW7.js";import"./dataEntryStyles-CXgABA36.js";import"./ActivePoints-CV4njewT.js";import"./Dot-BzJc6zKJ.js";import"./Symbols-B6hJzkZp.js";import"./symbol-CfSL_ueN.js";import"./activeStyles-OBIkZwuM.js";import"./ErrorBarContext-Djnm78PX.js";import"./SetGraphicalItem-ChpZiN84.js";import"./useIsDotOffScreen-BkTvTDIC.js";import"./ActiveShapeUtils-CndXeXQ-.js";import"./useEffectiveDataKey-Bu4lYF27.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CG2boB2a.js";import"./Rectangle-C5cWcVAY.js";import"./util-Dxo8gN5i.js";import"./Sector-8PuxcGKc.js";const It={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},qt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
