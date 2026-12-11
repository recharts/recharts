import{R as e}from"./iframe-B9x98kyL.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-5jH3OitH.js";import{R as h}from"./zIndexSlice-C9Sg6RIZ.js";import{C as g}from"./ComposedChart-4c5unyDD.js";import{L as x}from"./Line-D3RTOBR6.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-D_mouqQ-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BtYbnG7z.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-zbfi4IIV.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-DvZd1xfT.js";import"./index-DWxNT4rm.js";import"./index-DQJJZw9v.js";import"./Layer-BziRfAE6.js";import"./Text-ChZFacHW.js";import"./ZIndexLayer-B3kcx2fw.js";import"./Label-C0E0SyCP.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CnZYiLEJ.js";import"./types-CGWWmsr6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-gzfTiBsi.js";import"./index-CGmLsEBA.js";import"./index-BuKkro4N.js";import"./axisSelectors-2ZDkEPaY.js";import"./RechartsWrapper-DWtqnRJ2.js";import"./index-D83kaZO4.js";import"./fillDefinitions-B5uzyCsA.js";import"./CartesianChart-BEzGjUgi.js";import"./chartDataContext-qlW3vvXs.js";import"./CategoricalChart-TGSsvZ0G.js";import"./getRadiusAndStrokeWidthFromDot-Y5i7jvMp.js";import"./Curve-B1xfaxZq.js";import"./step-BB4Dnb2P.js";import"./path-BBMZd4YL.js";import"./useAnimationId-zUFXxFqW.js";import"./dataEntryStyles-DLjv2mDm.js";import"./ActivePoints-CtN9Y23S.js";import"./Dot-BEN0VgEd.js";import"./activeStyles-I2iwW0q9.js";import"./Symbols-DQtjnrZe.js";import"./symbol-a0Y6Qwbl.js";import"./ErrorBarContext-CquevCrp.js";import"./SetGraphicalItem-BZ8p_Cpj.js";import"./ActiveShapeUtils-BTBlecMw.js";import"./useEffectiveDataKey-0mySRWHN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dl5RlIYG.js";import"./Rectangle-D3ShJNR4.js";import"./util-Dxo8gN5i.js";import"./Sector-Bd1Y7IPW.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
