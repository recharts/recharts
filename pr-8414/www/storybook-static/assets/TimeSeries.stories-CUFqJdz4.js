import{R as e}from"./iframe-Dem6403D.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BlKGur_l.js";import{R as h}from"./zIndexSlice-ChSa_LWU.js";import{C as g}from"./ComposedChart-DDQ4Fucp.js";import{L as x}from"./Line-DJlwp9Vi.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-WYb3Gpzc.js";import{T as V}from"./Tooltip-BlHXW4TC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-g7ahW8JC.js";import"./get-cmkoey9f.js";import"./CartesianAxis-Cf-kMOxY.js";import"./Layer-dci7yhTV.js";import"./Text-Cj8MWPZB.js";import"./ZIndexLayer-BA0RwsFF.js";import"./index-CI2v-OHi.js";import"./index-C8kYWl08.js";import"./Label-D96q3lPa.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BaYZz0Db.js";import"./redux-toolkit.esm-D9WW1nuK.js";import"./types-DJvVr2ik.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BZ-M56u2.js";import"./index-DOOqjhir.js";import"./index-oNHOIOQ3.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-BL9j1q_s.js";import"./RechartsWrapper-DWiBkmNT.js";import"./index-BGsw0Ftv.js";import"./fillDefinitions-DuiUWmO_.js";import"./CartesianChart-BmLE9-Ti.js";import"./chartDataContext-CrgErRNV.js";import"./CategoricalChart-94EyDXjC.js";import"./getRadiusAndStrokeWidthFromDot-BGdqpji8.js";import"./Curve-BbMiM8gc.js";import"./step-Cqfnifg7.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CTs8iXaN.js";import"./dataEntryStyles-Bf_o_Lvy.js";import"./ActivePoints-ZD71mj8R.js";import"./Dot-CHGhG36m.js";import"./activeStyles-AdWc23uf.js";import"./useAnimationId-BDxQsmUM.js";import"./Symbols-Ctjo-RcK.js";import"./symbol-CGY4fIb_.js";import"./ErrorBarContext-Dmdcb1vr.js";import"./SetGraphicalItem--iEs8k3Q.js";import"./ActiveShapeUtils-DXEY5ZCy.js";import"./useEffectiveDataKey-DmcEubSk.js";import"./getUniqPayload-C6rQCDWI.js";import"./uniqBy-CulC8N-M.js";import"./iteratee-B8sZ7Lhp.js";import"./isArguments-D_mRQkS-.js";import"./Cross-ZhZylotk.js";import"./Rectangle-CSokdeEe.js";import"./util-Dxo8gN5i.js";import"./Sector-B5lSGjj-.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
