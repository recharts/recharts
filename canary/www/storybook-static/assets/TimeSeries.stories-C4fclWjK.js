import{R as e}from"./iframe-BfRGPKLQ.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-TuDhkEOP.js";import{R as h}from"./zIndexSlice-Bu-NM4GC.js";import{C as g}from"./ComposedChart-RDb-Hb1F.js";import{L as x}from"./Line-PQSy_jin.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-k2FrlzUt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C_Lgy1ay.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-AdejfTf9.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-CEzmXQei.js";import"./index-CFllRAwO.js";import"./index-B9s4mQUi.js";import"./Layer-Bz2xmqrs.js";import"./Text-BHdSde-d.js";import"./ZIndexLayer-CRyqotxg.js";import"./Label-C8AXV86s.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-2fOOKqPt.js";import"./types-DyXSNauQ.js";import"./getTicks-BwWk7RBL.js";import"./zoomAnimationRegistry-BRqCAX8H.js";import"./renderedTicksSlice-CNB3-SbT.js";import"./index-DSQj_q8-.js";import"./index-DlYgn_1-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-Bsx-xvtO.js";import"./RechartsWrapper-BqMTOqeH.js";import"./index-CWVZVKct.js";import"./fillDefinitions-Bmb-EJ1V.js";import"./CartesianChart-CjUVrEYX.js";import"./chartDataContext-CBqoVFju.js";import"./CategoricalChart-DQONQlFO.js";import"./once-Cymp7K-m.js";import"./Curve-Cn5AZNM2.js";import"./step-CNfiRDhP.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CtIpsBFP.js";import"./dataEntryStyles-DQgJ28as.js";import"./ActivePoints-ETSTJXvS.js";import"./Dot-B0VqCr6n.js";import"./Symbols-7X4rGx3n.js";import"./symbol-Ryv2FHI8.js";import"./activeStyles-BihZL2yT.js";import"./ErrorBarContext-thBd6akJ.js";import"./SetGraphicalItem-kgAWV5vp.js";import"./useIsDotOffScreen-DhF9gnq8.js";import"./ActiveShapeUtils-D08k6JDk.js";import"./useEffectiveDataKey-B4YVjAgl.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-i8PKlBwn.js";import"./Rectangle-D-DRlKka.js";import"./util-Dxo8gN5i.js";import"./Sector-g1KXo7a2.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
