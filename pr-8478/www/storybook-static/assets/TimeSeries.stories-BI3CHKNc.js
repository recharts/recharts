import{R as e}from"./iframe-ChkOjVo1.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CnYqOYu4.js";import{R as h}from"./zIndexSlice-B5qPy-HU.js";import{C as g}from"./ComposedChart-BlvBSE1b.js";import{L as x}from"./Line-DFkGmg8B.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Bet9mRpx.js";import{T as V}from"./Tooltip-BXX_SeiD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ca3O8AjA.js";import"./get-cmkoey9f.js";import"./CartesianAxis-B843MIDA.js";import"./Layer-B8osybbB.js";import"./Text-C9Up6lBM.js";import"./ZIndexLayer-DvDVjHuZ.js";import"./index-DPDj6d14.js";import"./index-H0NdMV2N.js";import"./Label-qTcsspJg.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BGlbFgQC.js";import"./redux-toolkit.esm-BAIYnOg6.js";import"./types-D9-Ld5Gu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CtxvbLR8.js";import"./index-Bqt61pMX.js";import"./index-DnEmlp4P.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-CZ-kxmSp.js";import"./RechartsWrapper-BZvmXymE.js";import"./index-CgkFDrKP.js";import"./fillDefinitions-CzowOK6Z.js";import"./CartesianChart-CAa7cVUP.js";import"./chartDataContext-CxJv8uUQ.js";import"./CategoricalChart-B6d7mTJM.js";import"./getRadiusAndStrokeWidthFromDot-DLcBzzKU.js";import"./Curve-CsGDquzK.js";import"./step-D6W8sHvW.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CD5qWXpd.js";import"./dataEntryStyles-BL9EraQi.js";import"./ActivePoints-B3AB0fH_.js";import"./Dot-DBLbWSLf.js";import"./activeStyles-D0gk6oxA.js";import"./useAnimationId-DjPSVErI.js";import"./Symbols-C7hxtaPN.js";import"./symbol-T9dmNZU2.js";import"./ErrorBarContext-DTXVhoWv.js";import"./SetGraphicalItem-NA4Iy81E.js";import"./ActiveShapeUtils-TItXN5zQ.js";import"./useEffectiveDataKey-DYBQo0jT.js";import"./getUniqPayload-anacnsV1.js";import"./uniqBy-D8NDXk1n.js";import"./iteratee-DGw9VqHE.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BetapdDW.js";import"./Rectangle-Y05HB1sH.js";import"./util-Dxo8gN5i.js";import"./Sector-B2YsEhvp.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
