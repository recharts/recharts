import{R as e}from"./iframe-BX2ZD4mp.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-AmWBgLB1.js";import{R as h}from"./zIndexSlice-BN_gi9xu.js";import{C as g}from"./ComposedChart-LV9K_67P.js";import{L as x}from"./Line-CvZOIeym.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-D-s8eyQz.js";import{T as V}from"./Tooltip-ftFKTTVn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ckl2gF3b.js";import"./get-cmkoey9f.js";import"./CartesianAxis-Cc1rPqN_.js";import"./Layer-DxbfBdLE.js";import"./Text-CkBQQ9Kt.js";import"./ZIndexLayer-bYmQLB8R.js";import"./index-C47SkiGv.js";import"./index-hYho0v__.js";import"./Label-BWPuvbdi.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B5kAouOf.js";import"./redux-toolkit.esm-C9HE3hkZ.js";import"./types-l7yq1VH0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DBQCfy28.js";import"./index-IPKqMXHS.js";import"./index-BMcMwIld.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-CsQZrfvO.js";import"./RechartsWrapper-CMQCIS6y.js";import"./index-OagmzZf1.js";import"./fillDefinitions-ohKfjuOk.js";import"./CartesianChart-DveLmlw2.js";import"./chartDataContext-hFWYaYXT.js";import"./CategoricalChart-Bpvhs88v.js";import"./getRadiusAndStrokeWidthFromDot-CmNqd63L.js";import"./Curve-DH8ZhUR-.js";import"./step-Dmrw4-MQ.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DwbjZ91O.js";import"./dataEntryStyles-DN-Vy3P0.js";import"./ActivePoints-ByUxeMjM.js";import"./Dot-D_rfGgo4.js";import"./activeStyles-DC-ctnWv.js";import"./useAnimationId-DO_e1tEN.js";import"./Symbols-DDMwFGVT.js";import"./symbol-CVo0cdSP.js";import"./ErrorBarContext-z39xy89E.js";import"./SetGraphicalItem-7po3ahPB.js";import"./ActiveShapeUtils-j8mKaFGe.js";import"./useEffectiveDataKey-c90hFtLc.js";import"./getUniqPayload-CqmiDJKS.js";import"./uniqBy-UzWOPNRT.js";import"./iteratee-CL3BYdNt.js";import"./isArguments-D_mRQkS-.js";import"./Cross-zFAlEzNS.js";import"./Rectangle-TsvmTFQ6.js";import"./util-Dxo8gN5i.js";import"./Sector-GDfM2DIN.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
