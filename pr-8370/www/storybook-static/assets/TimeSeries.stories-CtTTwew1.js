import{R as e}from"./iframe-BVZQhDQb.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CxqEoUs4.js";import{R as h}from"./zIndexSlice-CvPFV0rE.js";import{C as g}from"./ComposedChart-_MlffmOe.js";import{L as x}from"./Line-BiCU8sJ9.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DoHiRESg.js";import{T as V}from"./Tooltip-C0TotN4r.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIMNI2eS.js";import"./get-cmkoey9f.js";import"./CartesianAxis-D40kW6wB.js";import"./Layer-BGZuzTlK.js";import"./Text-us7rHdD6.js";import"./ZIndexLayer-Cuw0A80Z.js";import"./index-Z6N3ZeQa.js";import"./index-fpB_VrVG.js";import"./Label-DGHJNstg.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CFBvK-jd.js";import"./redux-toolkit.esm-G7AA5-HZ.js";import"./types-BvnuYHtS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CiDT9x5W.js";import"./index-D3f-t57o.js";import"./index-CQCfwvvM.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-C4CRZ3K2.js";import"./RechartsWrapper-ChWnDyRW.js";import"./index-Dzg4iVTy.js";import"./fillDefinitions-BqkedMrU.js";import"./CartesianChart-Cn2kve4d.js";import"./chartDataContext-Cb6rHOKi.js";import"./CategoricalChart-BvORztFy.js";import"./getRadiusAndStrokeWidthFromDot-CfgS4t_-.js";import"./Curve-D2zvLt-9.js";import"./step-B09WOZ3Q.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-1kPjf9aD.js";import"./dataEntryStyles-DR0xnuIu.js";import"./ActivePoints-DKniYuU2.js";import"./Dot-sgUC6VHk.js";import"./activeStyles-1Veyb6Gh.js";import"./useAnimationId-BDIrplxq.js";import"./Symbols-DLHLz281.js";import"./symbol-CnPuIh6W.js";import"./ErrorBarContext-bBn0NzwS.js";import"./SetGraphicalItem-D9-QUsd-.js";import"./ActiveShapeUtils-U11X9-O8.js";import"./useEffectiveDataKey-CSWAQicP.js";import"./getUniqPayload-Dby5CKyW.js";import"./uniqBy-Lcb6kwOB.js";import"./iteratee-Bwhr6qmM.js";import"./isArguments-D_mRQkS-.js";import"./Cross-C4bHxJaB.js";import"./Rectangle-DYvew1M6.js";import"./util-Dxo8gN5i.js";import"./Sector-BJWEaKcz.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
