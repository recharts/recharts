import{R as e}from"./iframe-CLjaqnAT.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-fQnBjS6F.js";import{R as h}from"./zIndexSlice-Dra26Hz0.js";import{C as g}from"./ComposedChart-Ctl9Wm53.js";import{L as x}from"./Line-BjxGVe4h.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-B4bULup_.js";import{T as V}from"./Tooltip-BKJHM1RC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Lvi5Iykm.js";import"./get-CjriyByo.js";import"./CartesianAxis-tyJfwNtV.js";import"./Layer-B7FeTkw6.js";import"./Text-Dur9aTzz.js";import"./ZIndexLayer-CeWgx6zC.js";import"./index-DSqBgRR7.js";import"./index-BzMIk4bo.js";import"./Label-BuiUWea9.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-9gmyP701.js";import"./redux-toolkit.esm-BYptY1BX.js";import"./types-qiEr4_MB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DmRXyKXb.js";import"./index-DwXnB6pk.js";import"./index-Biy1PN88.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-CbA1e5AV.js";import"./RechartsWrapper-DbAl2Zkb.js";import"./index-ZIgDt0Id.js";import"./fillDefinitions-B25O32J1.js";import"./CartesianChart-4zN_UbFc.js";import"./chartDataContext-wCGiV28k.js";import"./CategoricalChart-Cer-QsSV.js";import"./getRadiusAndStrokeWidthFromDot-BuLtKiA0.js";import"./Curve-BhXiVv0R.js";import"./step-DTSnA1fx.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CkzJm758.js";import"./ActivePoints-DjXDHGG0.js";import"./Dot-CR6xtcnf.js";import"./activeStyles-Cae7fMkT.js";import"./useAnimationId-ZyhEvp6G.js";import"./Symbols-XJvHSiku.js";import"./symbol-BUKB-QhU.js";import"./ErrorBarContext-DjPiDKP0.js";import"./SetGraphicalItem-98S_hhj_.js";import"./ActiveShapeUtils-CVq8VLLv.js";import"./useEffectiveDataKey-DItjP70_.js";import"./getUniqPayload-B2-1BPv-.js";import"./uniqBy-vpKdZ28D.js";import"./iteratee-BPZWAqXo.js";import"./isArguments-yB-y1yaH.js";import"./Cross-CLWJiHQk.js";import"./Rectangle-Dh-oNGwI.js";import"./util-Dxo8gN5i.js";import"./Sector-ThLsilLg.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
