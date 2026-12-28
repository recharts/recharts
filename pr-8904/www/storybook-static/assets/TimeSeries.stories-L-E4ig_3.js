import{R as e}from"./iframe-DF1Q3x1o.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CvupyN7D.js";import{R as h}from"./zIndexSlice-oiyVUOqB.js";import{C as g}from"./ComposedChart-wkRvUEpp.js";import{L as x}from"./Line-eUTi_iWF.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-DINgshOH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CpJgX_s3.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-Bl6Ermxa.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-CxbCpZ-b.js";import"./index-B5MtOvdU.js";import"./index-BhSfkske.js";import"./Layer-C4Z2nVZV.js";import"./Text-Xz3CCXFI.js";import"./ZIndexLayer-CY40Bt-a.js";import"./Label-DxcElzn6.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BgcJCGYP.js";import"./types-6GWKGlZC.js";import"./getTicks-Ckga1Uux.js";import"./zoomAnimationRegistry-DQcHpee-.js";import"./renderedTicksSlice-CDknNQz1.js";import"./index-bbrzqV2B.js";import"./index-B9CVoIY6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-BU7H0wBM.js";import"./RechartsWrapper-CjlYmymF.js";import"./index-GInvtDBq.js";import"./fillDefinitions-uUVGEANC.js";import"./CartesianChart-CO6yCT0y.js";import"./chartDataContext-DTdOGR52.js";import"./CategoricalChart-vjj6AyY0.js";import"./once-Cymp7K-m.js";import"./Curve-DaNfDEha.js";import"./step-DgmXuU0c.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Bjj330Zu.js";import"./dataEntryStyles-DQXv0YSL.js";import"./ActivePoints-KBh4XfmM.js";import"./Dot-DSLiZRAs.js";import"./Symbols-CktCFtrr.js";import"./symbol-Cx-i_9Mk.js";import"./activeStyles-DLqIXYEE.js";import"./ErrorBarContext-BDYUl74x.js";import"./SetGraphicalItem-_xBhUG73.js";import"./useIsDotOffScreen-9007JDra.js";import"./ActiveShapeUtils-BLP-dgyN.js";import"./useEffectiveDataKey-CCbA0fo_.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BuVXr-rF.js";import"./Rectangle-CA2V-kDN.js";import"./util-Dxo8gN5i.js";import"./Sector-Dr04IW8f.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
