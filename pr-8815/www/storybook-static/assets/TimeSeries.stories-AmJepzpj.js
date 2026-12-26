import{R as e}from"./iframe-B5wG1DGO.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-C8Db6NYA.js";import{R as h}from"./zIndexSlice-BM200zDc.js";import{C as g}from"./ComposedChart-BUOSs-hr.js";import{L as x}from"./Line-BY6F4lc8.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-GRj5thmk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BaSANxdI.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-35m535Pc.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-BtOZLqQ0.js";import"./index-Qhu_1pLA.js";import"./index-bUMrhyZ4.js";import"./Layer-BPxUxepr.js";import"./Text-eWp_mWh1.js";import"./ZIndexLayer-BSNLlyjO.js";import"./Label-CaNWQqC0.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BXQ1dtKL.js";import"./types-6k351zsd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C36e-KjR.js";import"./index-CBsBZjPB.js";import"./index-D1_TVXRM.js";import"./axisSelectors-CKO7CUbO.js";import"./RechartsWrapper-CL9iIAay.js";import"./index-BOrYv3rA.js";import"./fillDefinitions-CcG4_QtB.js";import"./CartesianChart-D29VpMv5.js";import"./chartDataContext-CieJVtGw.js";import"./CategoricalChart-CEIAQh29.js";import"./once-Cymp7K-m.js";import"./Curve-CR_t1Vdr.js";import"./step-DuTFZaa4.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CHBHgBrD.js";import"./useAnimationId-CAkIchYa.js";import"./dataEntryStyles-DO9xqNSu.js";import"./ActivePoints-Dro5yJcA.js";import"./Dot-CqUJJDaz.js";import"./Symbols-Ba0r_Io5.js";import"./symbol-Ditm2VKR.js";import"./activeStyles-CyAFJtGg.js";import"./ErrorBarContext-BQhomEbq.js";import"./SetGraphicalItem-B2v-n5Ay.js";import"./useIsDotOffScreen-9fbH7tCR.js";import"./ActiveShapeUtils-zKj-fEko.js";import"./useEffectiveDataKey-DGa-17PP.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CVL1cjYM.js";import"./Rectangle-BNDZEr_s.js";import"./util-Dxo8gN5i.js";import"./Sector-js99PFak.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
