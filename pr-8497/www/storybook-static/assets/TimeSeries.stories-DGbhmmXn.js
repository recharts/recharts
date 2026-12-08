import{R as e}from"./iframe-CKMJOeJV.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DNNvyAeu.js";import{R as h}from"./zIndexSlice-BowowWZQ.js";import{C as g}from"./ComposedChart-C7dUHYeV.js";import{L as x}from"./Line-CdBtn52O.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-W9YKZG52.js";import{T as V}from"./Tooltip-DUdigXbo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cu5dNeQg.js";import"./get-cmkoey9f.js";import"./CartesianAxis-BnyZat7z.js";import"./Layer-4zao4VCJ.js";import"./Text-DqFQfrj8.js";import"./ZIndexLayer-BM_MvMEU.js";import"./index-Ch2-qKbM.js";import"./index-CfHqqt8-.js";import"./Label-CLCn3YXH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Diz4bXtK.js";import"./redux-toolkit.esm-CRsnA5u2.js";import"./types-Bv-2UJcW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-8gNpRCZx.js";import"./index-4JoHcLgc.js";import"./index-QUMGj96c.js";import"./axisSelectors-DVcHIbCr.js";import"./RechartsWrapper-S6QvhnWJ.js";import"./index-CQ4de5om.js";import"./fillDefinitions-tNIqIIiM.js";import"./CartesianChart-B8lz9SED.js";import"./chartDataContext-unc28mDj.js";import"./CategoricalChart-Dg2KcAPX.js";import"./getRadiusAndStrokeWidthFromDot-BUrZdoYM.js";import"./Curve-Dy83wjen.js";import"./step-Bgp__kIG.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C4WgXsvk.js";import"./dataEntryStyles-MtPEmRD-.js";import"./ActivePoints-BV52Nj1f.js";import"./Dot-DRo6mmMO.js";import"./activeStyles-rRgCVYOI.js";import"./useAnimationId-DAgGIdW9.js";import"./Symbols-CAIctr_a.js";import"./symbol-DQG3O3V0.js";import"./ErrorBarContext-DHkYNe-U.js";import"./SetGraphicalItem-D6qtTAug.js";import"./ActiveShapeUtils-BbUn4DnO.js";import"./useEffectiveDataKey-Dsr2DoWu.js";import"./getUniqPayload-0vb-igae.js";import"./uniqBy-B641URGq.js";import"./iteratee-qj1-l8Hb.js";import"./isArguments-C3EsF7Rg.js";import"./Cross-JhA9IBle.js";import"./Rectangle-DuzvtCCp.js";import"./util-Dxo8gN5i.js";import"./Sector-FTgsGYyD.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
