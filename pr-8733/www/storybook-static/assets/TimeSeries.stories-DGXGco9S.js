import{R as e}from"./iframe-CzmI0hLl.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-MSkpW47S.js";import{R as h}from"./zIndexSlice-COq5pk6f.js";import{C as g}from"./ComposedChart-BdNbfjvQ.js";import{L as x}from"./Line-BsXgGufU.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BT0Vuo_W.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BaC_RIul.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-Cx7BlOcp.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-Dnk-fqd6.js";import"./index-B-QVIPsH.js";import"./index-CV_Cz3tU.js";import"./Layer-CxIEpyy9.js";import"./Text-BrJK9Aje.js";import"./ZIndexLayer-e8a_sAuO.js";import"./Label-B0JbmJru.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BWnwIHC4.js";import"./types-yhQaf32_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CHnEVdcs.js";import"./index-CQXSC00-.js";import"./index-DBJSZKM-.js";import"./axisSelectors-DA_aVUGn.js";import"./RechartsWrapper-0n_o8D1v.js";import"./index-Dj21xzkz.js";import"./fillDefinitions-BJxX2P5e.js";import"./CartesianChart-DHHiTk_R.js";import"./chartDataContext-BrdFErJC.js";import"./CategoricalChart-DjvtaV_d.js";import"./useIsDotOffScreen-CySylA-N.js";import"./dataEntryStyles-CvVwwJEj.js";import"./Curve-Ax-wbDja.js";import"./step-CAXZpKKJ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D4wn6DqC.js";import"./ActivePoints-Dn9TCc-q.js";import"./Dot-BTV5YnyI.js";import"./Symbols-B_G0pLlY.js";import"./symbol-DSfAHxrw.js";import"./activeStyles-CPMEiR1t.js";import"./ErrorBarContext-1TMR3c6G.js";import"./SetGraphicalItem-DOy-i4yY.js";import"./ActiveShapeUtils-DHd361Qc.js";import"./useEffectiveDataKey-DuAQYPTp.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CfeiecN5.js";import"./Rectangle-DlW5lTZ4.js";import"./util-Dxo8gN5i.js";import"./Sector-CeMhPqvR.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
