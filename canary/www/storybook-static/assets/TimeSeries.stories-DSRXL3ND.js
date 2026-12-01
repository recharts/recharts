import{R as e}from"./iframe-DfjJYGTg.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BMPNbOzF.js";import{R as h}from"./zIndexSlice-CQfMCuhH.js";import{C as g}from"./ComposedChart-BVnh8Ms2.js";import{L as x}from"./Line-tgnELAxu.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-CxCxHG5r.js";import{T as V}from"./Tooltip-BKnIEZf1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DjQa5-w1.js";import"./get-cmkoey9f.js";import"./CartesianAxis-BtcnveBE.js";import"./Layer-S1buH47x.js";import"./Text-Do_eUkW_.js";import"./ZIndexLayer-Dk3-x2Da.js";import"./index-DLiVfZ2W.js";import"./index-BxvR_YGV.js";import"./Label-D6kZGfa2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_7AGvaHa.js";import"./redux-toolkit.esm-Dja2qD2Z.js";import"./types-BfWLb-1E.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D_HV0mkP.js";import"./index-DiR3BzbP.js";import"./index-Bkh14Vbm.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-DCRV_GaE.js";import"./RechartsWrapper-C7dktUaY.js";import"./index-Cx4rkML3.js";import"./fillDefinitions-0UAh8ZQW.js";import"./CartesianChart-Bil_lTjC.js";import"./chartDataContext-BO9a12oX.js";import"./CategoricalChart-C64VISuP.js";import"./getRadiusAndStrokeWidthFromDot-1ZYYksrv.js";import"./Curve-Bh3l21kP.js";import"./step-Ckb7EF3c.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DS4iTHme.js";import"./dataEntryStyles-CPJmlH2W.js";import"./ActivePoints-CVqYTrGg.js";import"./Dot-DkrcSyGe.js";import"./activeStyles-DLg0t3p_.js";import"./useAnimationId-CjdXgNhN.js";import"./Symbols-CQGkd0Qp.js";import"./symbol-DduyAikt.js";import"./ErrorBarContext-BYPKjOnh.js";import"./SetGraphicalItem-DtvPyFE2.js";import"./ActiveShapeUtils-CuLsyNRh.js";import"./useEffectiveDataKey-r_8cXpYw.js";import"./getUniqPayload-D4DI2p5W.js";import"./uniqBy-DRtmFKK2.js";import"./iteratee-B7MsWR_D.js";import"./isArguments-D_mRQkS-.js";import"./Cross-Dm69El9m.js";import"./Rectangle-BMG0z877.js";import"./util-Dxo8gN5i.js";import"./Sector-DemwfIM4.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
