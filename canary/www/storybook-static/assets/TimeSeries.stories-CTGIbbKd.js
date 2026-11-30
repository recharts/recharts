import{R as e}from"./iframe-CMoD9lim.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DsMl6QNj.js";import{R as h}from"./zIndexSlice-CG49Pjdz.js";import{C as g}from"./ComposedChart-BqXmuVXf.js";import{L as x}from"./Line-7XNNRYgu.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-BqW53hk1.js";import{T as V}from"./Tooltip-B4cMDBHT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yfYxX40z.js";import"./get-CjriyByo.js";import"./CartesianAxis-D7xZBhZR.js";import"./Layer-CBqor8LB.js";import"./Text-BUh1Y8o7.js";import"./ZIndexLayer-B0AaZENQ.js";import"./index-ff2Z7khU.js";import"./index-BOuJlj_C.js";import"./Label-DbUMlf8U.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B_exPFge.js";import"./redux-toolkit.esm-D7K7OKLs.js";import"./types-CoUzEILh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-uLqqubYp.js";import"./index-BySAyKyj.js";import"./index-BtZP3qJx.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-BqK4FS8e.js";import"./RechartsWrapper-BlHWXmTO.js";import"./index-DK32M0Q9.js";import"./fillDefinitions-Bb_xbQv8.js";import"./CartesianChart-D91Tj77U.js";import"./chartDataContext-B7jhRwFH.js";import"./CategoricalChart-GHPHekc5.js";import"./getRadiusAndStrokeWidthFromDot-DEdkGojA.js";import"./Curve-Cm-turVQ.js";import"./step-BQtMLCy4.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-DGLxxQeu.js";import"./ActivePoints-CssmXpiX.js";import"./Dot-CUWN0i-F.js";import"./activeStyles-Bp5aHhVG.js";import"./useAnimationId-4IQWKMnC.js";import"./Symbols-B3tfcZWg.js";import"./symbol-1Y5mqw-P.js";import"./ErrorBarContext-DZYZBLV0.js";import"./SetGraphicalItem-DxRePB76.js";import"./ActiveShapeUtils-BY6VCKnK.js";import"./useEffectiveDataKey-B7WkYjY5.js";import"./getUniqPayload-ChACINPU.js";import"./uniqBy-CuY7s1tO.js";import"./iteratee-C3yS0NCc.js";import"./isArguments-yB-y1yaH.js";import"./Cross-D37iYGcO.js";import"./Rectangle-ht_DVSud.js";import"./util-Dxo8gN5i.js";import"./Sector-BtG-_qD4.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
