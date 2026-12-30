import{R as e}from"./iframe-Cw3eybZn.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BM9mfYuA.js";import{R as h}from"./zIndexSlice-BqufBBMC.js";import{C as g}from"./ComposedChart-JxBMNoGw.js";import{L as x}from"./Line-DLll9n0X.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-Dty_7-1H.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-eD9d_170.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-CrMEmYHy.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-x5Uhypwh.js";import"./index-CcCCrg1D.js";import"./index-CaPxOSck.js";import"./Layer-Dw04Jrgs.js";import"./Text-FYLtAcn7.js";import"./ZIndexLayer-DfdbYqAs.js";import"./Label-Gi8qd8Vk.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-C883Fu3Q.js";import"./types-9uaMAelZ.js";import"./getTicks-CTflX2oY.js";import"./zoomAnimationRegistry-PlOo1snV.js";import"./renderedTicksSlice-BD5zssVB.js";import"./index-BDSK_wQe.js";import"./index-Dq9WxAOQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-CvTRqI8b.js";import"./RechartsWrapper-k9Ug3D7N.js";import"./index-CWK_WZLH.js";import"./fillDefinitions-DPc3l0F2.js";import"./CartesianChart-Dsxb_vDz.js";import"./chartDataContext-CO4wxn87.js";import"./CategoricalChart-CNIdgEch.js";import"./once-Cymp7K-m.js";import"./Curve-BIIQxB4Y.js";import"./step-DzjUA3xx.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DVwRepP6.js";import"./dataEntryStyles-Bv2j5Q8v.js";import"./ActivePoints-DXb2Z3pw.js";import"./Dot-ChwgvZNQ.js";import"./Symbols-B0oPPxr9.js";import"./symbol-CLJ2Wd0A.js";import"./activeStyles-CoWeZqrH.js";import"./ErrorBarContext-Bj9eFZXy.js";import"./SetGraphicalItem-B1zXnIAx.js";import"./useIsDotOffScreen-DfkYo9Kz.js";import"./ActiveShapeUtils-B38x4-An.js";import"./useEffectiveDataKey-CbwlG9FR.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BEVP1Yic.js";import"./Rectangle-D-9czPkM.js";import"./util-Dxo8gN5i.js";import"./Sector-nHmPVtV1.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
