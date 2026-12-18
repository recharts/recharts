import{R as e}from"./iframe-BJqYs9KD.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-D0itBAqf.js";import{R as h}from"./zIndexSlice-Cfc5DjQx.js";import{C as g}from"./ComposedChart-CGefXOx-.js";import{L as x}from"./Line-BNvFHAVL.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BW55Jaix.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-rMU6JGvK.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-BuSng7Ss.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-BhKY8ifX.js";import"./index-DxINvD8Q.js";import"./index-C4unXbZ2.js";import"./Layer-C5oO7W6I.js";import"./Text-4_p9qnSa.js";import"./ZIndexLayer-BzGo66fh.js";import"./Label-vQls_-Wo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CzO4HLr6.js";import"./types-DDowzU7b.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BS9P47a8.js";import"./index-DJ0TDKfF.js";import"./index-CHuzT07H.js";import"./axisSelectors-8V0jxBjE.js";import"./RechartsWrapper-C2_7wUKT.js";import"./index-BM7A8Uwf.js";import"./fillDefinitions-BBAU9Rs0.js";import"./CartesianChart-S_VePw7G.js";import"./chartDataContext-B1hGBz76.js";import"./CategoricalChart-BRk9L581.js";import"./getMaxDotSize-B8dHGiPP.js";import"./dataEntryStyles-DTdnSlQ7.js";import"./Curve-DfcFzxul.js";import"./step-CJjPoMQx.js";import"./path-BBMZd4YL.js";import"./useAnimationId-COfsNFIs.js";import"./ActivePoints-qQRIdAMy.js";import"./Dot-pYlUfqDL.js";import"./Symbols-DL8JQhnV.js";import"./symbol-DnMLwxgq.js";import"./activeStyles-CNJm9eGL.js";import"./ErrorBarContext-CYD_mVFV.js";import"./SetGraphicalItem-BI4RdWLq.js";import"./ActiveShapeUtils-ClRiZmpf.js";import"./useEffectiveDataKey-CIxwXC8v.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DGF7CqFb.js";import"./Rectangle-sjzzaa_5.js";import"./util-Dxo8gN5i.js";import"./Sector-Nd6uHPra.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
