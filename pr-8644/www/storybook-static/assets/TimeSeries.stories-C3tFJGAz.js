import{R as e}from"./iframe-DeebgLal.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CXwC9fK5.js";import{R as h}from"./zIndexSlice-COx_6zQ2.js";import{C as g}from"./ComposedChart-PPS-t17b.js";import{L as x}from"./Line-C2PeRWeT.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-MxgV97hJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BF_Ik0EN.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-DNY8_xEI.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-yVAqzkvl.js";import"./index-C-4pVl2r.js";import"./index-CMgEyQvv.js";import"./Layer-C1H2TXeb.js";import"./Text-B5JiLPeR.js";import"./ZIndexLayer-Csp3jnXC.js";import"./Label-DP6mEX__.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-dSOWPi2z.js";import"./types-Cw4oBOhT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLMkyz5A.js";import"./index-BzqwJfmv.js";import"./index-CEQe_rUR.js";import"./axisSelectors-BgHuXk5E.js";import"./RechartsWrapper-Zs5ASBRm.js";import"./index-BEfqcz7H.js";import"./fillDefinitions-CchhGDS9.js";import"./CartesianChart-CSp4WA40.js";import"./chartDataContext-k836aLI8.js";import"./CategoricalChart-BOYsLQ6Y.js";import"./getMaxDotSize-D4-Fmya1.js";import"./dataEntryStyles-CwnZy3uF.js";import"./Curve-Ce7fegGX.js";import"./step-kQeiipgd.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ae5r3jJ8.js";import"./ActivePoints-CFlawSLv.js";import"./Dot-BYvoHKcM.js";import"./Symbols-cyDK3CYW.js";import"./symbol-CF9iXX5d.js";import"./activeStyles-CqFYDsPv.js";import"./ErrorBarContext-DMX713TJ.js";import"./SetGraphicalItem-x0m_S020.js";import"./ActiveShapeUtils-D9AoOZWQ.js";import"./useEffectiveDataKey-CtjZAtMe.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DnyYMWf1.js";import"./Rectangle-xv9VpkCc.js";import"./util-Dxo8gN5i.js";import"./Sector-BSVDFYf9.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
