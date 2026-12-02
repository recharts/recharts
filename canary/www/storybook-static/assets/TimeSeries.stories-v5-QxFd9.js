import{R as e}from"./iframe-CWoGHxf8.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DrCM7Dxi.js";import{R as h}from"./zIndexSlice-BQX3XsHd.js";import{C as g}from"./ComposedChart-xbwkQjsS.js";import{L as x}from"./Line-CALEQXts.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-4_dKfFtP.js";import{T as V}from"./Tooltip-CjABTX6W.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8kwQDZ0.js";import"./get-cmkoey9f.js";import"./CartesianAxis-OaNfMQKj.js";import"./Layer-DRjEr_2A.js";import"./Text-CJoMYxzc.js";import"./ZIndexLayer-ClJp8mwf.js";import"./index-qq_kMHS9.js";import"./index-ls4pvsPr.js";import"./Label-Cg31yUBV.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DBTLOwpK.js";import"./redux-toolkit.esm-DAvHi9Tt.js";import"./types-Cf-rVkLv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dzr_8ptJ.js";import"./index-Lu2Mpd1b.js";import"./index-ewOs-ZSe.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-BXC-MjEC.js";import"./RechartsWrapper-CeBqwotp.js";import"./index-D93Ue2bV.js";import"./fillDefinitions-CHN_OuMN.js";import"./CartesianChart-CXI-ZOTq.js";import"./chartDataContext-BIx7qMNO.js";import"./CategoricalChart-f5ggZM58.js";import"./getRadiusAndStrokeWidthFromDot-Diqw9KbF.js";import"./Curve-Bkx2dWkd.js";import"./step-C339qX4z.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-mTujtTql.js";import"./dataEntryStyles-Dvcctz1G.js";import"./ActivePoints-DXP4K5gT.js";import"./Dot-I0LW440a.js";import"./activeStyles-BmJB1i1X.js";import"./useAnimationId-CdcjNWK2.js";import"./Symbols-CDcTmsbC.js";import"./symbol-BTK5Jv-4.js";import"./ErrorBarContext-DioXmZz5.js";import"./SetGraphicalItem-BarT5RdL.js";import"./ActiveShapeUtils-BqAgBTuq.js";import"./useEffectiveDataKey-BOAKXZKE.js";import"./getUniqPayload-BaVqDOD-.js";import"./uniqBy-BN83keGp.js";import"./iteratee-BQjqfse2.js";import"./isArguments-D_mRQkS-.js";import"./Cross-CWoUiso4.js";import"./Rectangle-CouTGaC8.js";import"./util-Dxo8gN5i.js";import"./Sector-BNQbcxQG.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
