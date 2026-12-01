import{R as e}from"./iframe-DuMxf9BY.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BQEX7Eb-.js";import{R as h}from"./zIndexSlice-CtOIE1U8.js";import{C as g}from"./ComposedChart-D0FfEGwb.js";import{L as x}from"./Line-BJVvSo2y.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-_P-Pys1I.js";import{T as V}from"./Tooltip-BDdh3oSG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CK4iQddl.js";import"./get-CjriyByo.js";import"./CartesianAxis-DybUcu3E.js";import"./Layer-D6B-iLdp.js";import"./Text-BVsc4lxU.js";import"./ZIndexLayer-vAyOg9EV.js";import"./index-DzqZ1elj.js";import"./index-DywGz7TY.js";import"./Label-BugEkvzf.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DadAlXDW.js";import"./redux-toolkit.esm-BPxyyJTz.js";import"./types-DmtJJIng.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-7usQayk8.js";import"./index-BEl0MBt4.js";import"./index-B5Ovd9Ki.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-D5Ld9rmy.js";import"./RechartsWrapper-C5vdSHEx.js";import"./index-B7kVI2xe.js";import"./fillDefinitions-WYlMe_e0.js";import"./CartesianChart-CSyqtLKV.js";import"./chartDataContext-CeM8A8ww.js";import"./CategoricalChart-1FYAWTXq.js";import"./getRadiusAndStrokeWidthFromDot-Cm8UvGEP.js";import"./Curve-DalYyCuj.js";import"./step-WbNxn5gT.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BNsRy4Lz.js";import"./dataEntryStyles-7WQm50HX.js";import"./ActivePoints-CRgsREGI.js";import"./Dot-DVBThuAR.js";import"./activeStyles-B2xcGa0r.js";import"./useAnimationId-BJ20lCOO.js";import"./Symbols-9jsnh-Qa.js";import"./symbol-C3zVZtv7.js";import"./ErrorBarContext-B49eFaYH.js";import"./SetGraphicalItem-CV0NODno.js";import"./ActiveShapeUtils-IhmV4lJT.js";import"./useEffectiveDataKey-CTrAJkQ-.js";import"./getUniqPayload-CatmFEZM.js";import"./uniqBy-wDy1V_Vp.js";import"./iteratee-C5lS4Zpo.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DVUCNnQ9.js";import"./Rectangle-R1hEJ9AX.js";import"./util-Dxo8gN5i.js";import"./Sector-CPg1aOHd.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
