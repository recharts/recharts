import{R as e}from"./iframe-BQp9AnkL.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BH-adoyq.js";import{R as h}from"./zIndexSlice-D9wrM57n.js";import{C as g}from"./ComposedChart-CXmf4V0T.js";import{L as x}from"./Line-BZsWd-Go.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-ydjON069.js";import{T as V}from"./Tooltip-C_i2GXWz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-fP7-2mji.js";import"./get-CjriyByo.js";import"./CartesianAxis-ngxTJY09.js";import"./Layer-B_KOLTQx.js";import"./Text-CAKUvfmy.js";import"./ZIndexLayer-jhG-fbGs.js";import"./index-ubZTHwgm.js";import"./index-bFkhS2nS.js";import"./Label-oOM1mTcp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-T84K88Va.js";import"./redux-toolkit.esm-Cn35XGNh.js";import"./types-HXvmeqY9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-HTJnYnNE.js";import"./index-ZFQ6GX62.js";import"./index-C6Q9mS4C.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-1gXggY_X.js";import"./RechartsWrapper-1jly2IcK.js";import"./index-BiKaegDd.js";import"./fillDefinitions-I5u7OrRY.js";import"./CartesianChart-0nrbAMn1.js";import"./chartDataContext-u1zejJMd.js";import"./CategoricalChart-BLmneoUF.js";import"./getRadiusAndStrokeWidthFromDot-Bjxq3hxO.js";import"./Curve-7NGs_5Ch.js";import"./step-DAGsje_C.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CafkW3ix.js";import"./dataEntryStyles-nxBiU6Af.js";import"./ActivePoints-yAday5S7.js";import"./Dot-C_Cpc8Y-.js";import"./activeStyles-BaH7o0-P.js";import"./useAnimationId-CJe5RVzJ.js";import"./Symbols-2CTdILp9.js";import"./symbol-Dh55Irfr.js";import"./ErrorBarContext-Cc4wkcU2.js";import"./SetGraphicalItem-DR6MrOz4.js";import"./ActiveShapeUtils-Dfv9rwr2.js";import"./useEffectiveDataKey-qqgjgFc2.js";import"./getUniqPayload-BUJvwAcY.js";import"./uniqBy-49nP1pe0.js";import"./iteratee-CjmEdIh3.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Do-dEvhe.js";import"./Rectangle-VEb7PpYV.js";import"./util-Dxo8gN5i.js";import"./Sector-DTKYmg9Y.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,jt as __namedExportsOrder,Pt as default};
