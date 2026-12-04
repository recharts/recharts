import{R as e}from"./iframe-BETZ-4D7.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BTWvYAqE.js";import{R as h}from"./zIndexSlice-BOeEsBnV.js";import{C as g}from"./ComposedChart-UvkZD9Dp.js";import{L as x}from"./Line-BKrnAdRS.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-g4so6C3-.js";import{T as V}from"./Tooltip-BfymMNUa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqedlNHT.js";import"./get-cmkoey9f.js";import"./CartesianAxis-ZWydlSpG.js";import"./Layer-C-T6VoOK.js";import"./Text-gQtP3sNl.js";import"./ZIndexLayer-C12PxuCQ.js";import"./index-DaRVNCLt.js";import"./index-RT45CNzV.js";import"./Label-CftczS_2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C8XZUEjR.js";import"./redux-toolkit.esm-Cd7PqgS1.js";import"./types-Bd0hww1r.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BcBUcGqA.js";import"./index-CBBoO21h.js";import"./index-BKRWBsbj.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-Boajpc54.js";import"./RechartsWrapper-Cjcenyeu.js";import"./index-CWRBidZ4.js";import"./fillDefinitions-BdxUoody.js";import"./CartesianChart-CEUOVzVo.js";import"./chartDataContext-C9hBMRwd.js";import"./CategoricalChart-vVN2z9as.js";import"./getRadiusAndStrokeWidthFromDot-jphEXmAy.js";import"./Curve-CpMTRXJ0.js";import"./step-DExBlXFX.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-v1jHfdpn.js";import"./dataEntryStyles-hiBXH3OP.js";import"./ActivePoints-BlRMrI1X.js";import"./Dot-C2wwt_Jh.js";import"./activeStyles-BsKjF71r.js";import"./useAnimationId-Drd9Mgqp.js";import"./Symbols-DrwBLf5H.js";import"./symbol-BRunmGDx.js";import"./ErrorBarContext-4IKFVXbf.js";import"./SetGraphicalItem-CQPdGBRE.js";import"./ActiveShapeUtils-f-k8sU8F.js";import"./useEffectiveDataKey-4xwfHtbi.js";import"./getUniqPayload-DnzsmcEu.js";import"./uniqBy-Db6rs8R9.js";import"./iteratee-GqV7xrrs.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BxTl3boG.js";import"./Rectangle-ChTNBHyT.js";import"./util-Dxo8gN5i.js";import"./Sector-D1vRb7IX.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
