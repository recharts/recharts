import{R as e}from"./iframe-DrO2pF4n.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DeX8BCu1.js";import{R as h}from"./zIndexSlice-CYlY3U4L.js";import{C as g}from"./ComposedChart-Gbp0U4hE.js";import{L as x}from"./Line-BwftpuId.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-8NXWakTb.js";import{T as V}from"./Tooltip-DRWMp9A9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dnt9swib.js";import"./get-cmkoey9f.js";import"./CartesianAxis-DIz3z3bB.js";import"./Layer-B1l1D3gS.js";import"./Text-D2lIgNe9.js";import"./ZIndexLayer-f-upwzmC.js";import"./index-CieacA8s.js";import"./index-CKUo5ZQv.js";import"./Label-CKWQY3K7.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CuTcp4t5.js";import"./redux-toolkit.esm-bSAI8GOK.js";import"./types-CKGS4QeT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bd459vbc.js";import"./index-CVL2zrFQ.js";import"./index-CJfHb6C_.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-Bbh3fchb.js";import"./RechartsWrapper-DGHoGGQg.js";import"./index-BPdUxO02.js";import"./fillDefinitions-BbeyD_ZQ.js";import"./CartesianChart-BDhhO7EM.js";import"./chartDataContext-C1bsNEPw.js";import"./CategoricalChart-UDg0BP9m.js";import"./getRadiusAndStrokeWidthFromDot-DtZaD4hd.js";import"./Curve-B9ZWYha6.js";import"./step-Djkv9LuB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Do3dRZbR.js";import"./dataEntryStyles-Ct4k0MJ_.js";import"./ActivePoints-D9qsQiX9.js";import"./Dot-B6PpH71b.js";import"./activeStyles-Vax7Shxi.js";import"./useAnimationId-CKle67R0.js";import"./Symbols-we_U8oIJ.js";import"./symbol-CvndgDHH.js";import"./ErrorBarContext-D-N-mq5j.js";import"./SetGraphicalItem-XZgGPbik.js";import"./ActiveShapeUtils-iQrZ7r5S.js";import"./useEffectiveDataKey-6LaKyej8.js";import"./getUniqPayload-Clufx5-g.js";import"./uniqBy-CRsbAN9e.js";import"./iteratee-_gxRtCeK.js";import"./isArguments-D_mRQkS-.js";import"./Cross-ofbcOG1C.js";import"./Rectangle-BOgEnWjL.js";import"./util-Dxo8gN5i.js";import"./Sector-CKau_gg-.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
