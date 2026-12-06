import{R as e}from"./iframe-5CoN8A34.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BudfKtPl.js";import{R as h}from"./zIndexSlice-rAdcHiXy.js";import{C as g}from"./ComposedChart-DfUHb-zz.js";import{L as x}from"./Line-CugrqRlK.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-B1hs_Le1.js";import{T as V}from"./Tooltip-BL_RUGRT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C0y73tnd.js";import"./get-cmkoey9f.js";import"./CartesianAxis-P5gm4UvD.js";import"./Layer--Lr1n-hx.js";import"./Text-BkC2FEgC.js";import"./ZIndexLayer-CVBH85w6.js";import"./index-DukwBf-s.js";import"./index-DzN_XNZe.js";import"./Label-C-ePgcmA.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cb5PEeel.js";import"./redux-toolkit.esm-BtUOW4NH.js";import"./types-ZCxtx5ku.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CJ2qgymk.js";import"./index-D-7DRTLf.js";import"./index-CgRZEucr.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-BxI3sw4y.js";import"./RechartsWrapper-BAQvzEdd.js";import"./index-BkoLQ9_P.js";import"./fillDefinitions-B2xdz4bg.js";import"./CartesianChart-DSmaJO_l.js";import"./chartDataContext-BcnBDOtI.js";import"./CategoricalChart-DLUXYpbz.js";import"./getRadiusAndStrokeWidthFromDot-Dvb05fL4.js";import"./Curve-CVZykCVC.js";import"./step-fZ5h_7Ya.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D7Jg0NsN.js";import"./dataEntryStyles-BTNpqF_l.js";import"./ActivePoints-Dpfz-Yuk.js";import"./Dot-DctCJqCV.js";import"./activeStyles-DSZjOCM9.js";import"./useAnimationId-yxg56R3S.js";import"./Symbols-CMCRqiKn.js";import"./symbol-DGJQwelU.js";import"./ErrorBarContext-CViPpTu7.js";import"./SetGraphicalItem-BNrYI6Vu.js";import"./ActiveShapeUtils-DxUii0Qr.js";import"./useEffectiveDataKey-Dj_Fpi46.js";import"./getUniqPayload-qzAC2jbB.js";import"./uniqBy-CImn2pm_.js";import"./iteratee-DGkUoK1t.js";import"./isArguments-D_mRQkS-.js";import"./Cross-um9z-6w1.js";import"./Rectangle-DHGamDx7.js";import"./util-Dxo8gN5i.js";import"./Sector-CCaR3f9n.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
