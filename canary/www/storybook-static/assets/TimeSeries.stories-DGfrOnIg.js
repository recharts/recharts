import{R as e}from"./iframe-C-T4iXIq.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-C_ThF_v1.js";import{R as h}from"./zIndexSlice-OeY4egto.js";import{C as g}from"./ComposedChart-DnXc9wan.js";import{L as x}from"./Line-DuAASxyA.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-BvXiNdFa.js";import{T as V}from"./Tooltip-BPqf83ky.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cegz2Mip.js";import"./get-cmkoey9f.js";import"./CartesianAxis-CB9mOkTq.js";import"./Layer-CM56TElF.js";import"./Text-Dz3u7fH_.js";import"./ZIndexLayer-zOAXT7Uv.js";import"./index-Cz7hdPIF.js";import"./index-DeBWm_Jz.js";import"./Label-CRUuRLyQ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CyM-Qa5u.js";import"./redux-toolkit.esm-C48PnOmm.js";import"./types-IjEUC93m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BNi4GYX_.js";import"./index-3dJl6oyJ.js";import"./index-Cm4OMQnl.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-Bzq4z5Ia.js";import"./RechartsWrapper-CXy24G8O.js";import"./index-D5x_492X.js";import"./fillDefinitions-CmYwYQB0.js";import"./CartesianChart-CGm55Fdi.js";import"./chartDataContext-c38AbvjC.js";import"./CategoricalChart-DAImXQ5P.js";import"./getRadiusAndStrokeWidthFromDot-Cuy2xAxA.js";import"./Curve-DgR0EfXl.js";import"./step-DtrhuG3-.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CXbE0FQ8.js";import"./dataEntryStyles-UDWDgneh.js";import"./ActivePoints-BzjVrfz0.js";import"./Dot-RmnDUBlH.js";import"./activeStyles-Db3OfZNe.js";import"./useAnimationId-CNFxS5Q_.js";import"./Symbols-DTimP2h_.js";import"./symbol-CKODqStz.js";import"./ErrorBarContext-DkwHiG3E.js";import"./SetGraphicalItem-CSnxZBV5.js";import"./ActiveShapeUtils-fhmi984_.js";import"./useEffectiveDataKey-B3vIXMnQ.js";import"./getUniqPayload-BBlEMqw3.js";import"./uniqBy-CkcCxMlR.js";import"./iteratee-g_bUdjto.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BifZtQqG.js";import"./Rectangle-E8M_rtYK.js";import"./util-Dxo8gN5i.js";import"./Sector-CKhI1WU1.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
