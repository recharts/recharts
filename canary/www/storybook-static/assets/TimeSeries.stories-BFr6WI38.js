import{R as e}from"./iframe-B_T8oiap.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CI0scMAn.js";import{R as h}from"./zIndexSlice-Cy51zyhH.js";import{C as g}from"./ComposedChart-DFQasZck.js";import{L as x}from"./Line-DLeinRib.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-Fv7TtoYr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-5JyEowAG.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-C0mhQSHX.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-BTn8A5Ow.js";import"./index-Ds1L3icu.js";import"./index-DSyMctSv.js";import"./Layer-Beb9BqRQ.js";import"./Text-DpWcIPGL.js";import"./ZIndexLayer-DtTSTPym.js";import"./Label-Dy4mTb6g.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BNFU40U4.js";import"./types-DRV8myEZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-4WQ_SjJJ.js";import"./index-BQ2I9uWl.js";import"./index-BZqANZam.js";import"./axisSelectors-DtdxGdo6.js";import"./RechartsWrapper-DqM8jpqb.js";import"./index-DpEyy-uS.js";import"./fillDefinitions-9HCqSvbr.js";import"./CartesianChart-DKJsM8RO.js";import"./chartDataContext-irrMg7K6.js";import"./CategoricalChart-CjYPGDut.js";import"./once-Cymp7K-m.js";import"./Curve-B5s91Vh3.js";import"./step-BmiPDFOy.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B6XmN604.js";import"./dataEntryStyles-DTUFyOWQ.js";import"./ActivePoints-Bz1b0uV4.js";import"./Dot-fKixnhvk.js";import"./Symbols-Ga-fGo6S.js";import"./symbol-DjzGOr6K.js";import"./activeStyles-Da8bm1yp.js";import"./ErrorBarContext-BkvMHWYA.js";import"./SetGraphicalItem-DjjVh0Lw.js";import"./useIsDotOffScreen-j97FCFZB.js";import"./ActiveShapeUtils-DrF1q3pd.js";import"./useEffectiveDataKey-BcGwRxK3.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BGH2mMq8.js";import"./Rectangle-B0VyCn-H.js";import"./util-Dxo8gN5i.js";import"./Sector-3JzNY6Oa.js";const It={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},qt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,qt as __namedExportsOrder,It as default};
