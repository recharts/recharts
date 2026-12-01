import{R as e}from"./iframe-E7CPHPzi.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CW0sap9A.js";import{R as h}from"./zIndexSlice-D33mr6wa.js";import{C as g}from"./ComposedChart-CG7IGXQ9.js";import{L as x}from"./Line-O4hZxI4X.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-B00-9rTI.js";import{T as V}from"./Tooltip-D1bYHrof.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BY-4rdQu.js";import"./get-cmkoey9f.js";import"./CartesianAxis-DLDVjEHT.js";import"./Layer-DRsF9OJ4.js";import"./Text-CQn60lMg.js";import"./ZIndexLayer-B_A6_mzS.js";import"./index-Mc2R2vQ0.js";import"./index-eSHdMtDd.js";import"./Label-I0u_bH3p.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-ba8MXh5w.js";import"./redux-toolkit.esm-BsKrRe0Y.js";import"./types-Bh_xuzQz.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BN7yMAMp.js";import"./index-Ersdtiir.js";import"./index-DaT_dwJ0.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-kh6NpiQf.js";import"./RechartsWrapper-BfPIHLsp.js";import"./index-C8AzqKgz.js";import"./fillDefinitions-CySmHl0X.js";import"./CartesianChart-CmJms_m0.js";import"./chartDataContext-DJQsZZKn.js";import"./CategoricalChart-g-v2f5xc.js";import"./getRadiusAndStrokeWidthFromDot-Du4RR4LM.js";import"./Curve-CMAibyOv.js";import"./step-CFTWbcat.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Dl6s3NgS.js";import"./dataEntryStyles-Bks_dNSd.js";import"./ActivePoints-AMdvzbFA.js";import"./Dot-sGn3uIcA.js";import"./activeStyles-CqqOrfUT.js";import"./useAnimationId-Cd8whVDW.js";import"./Symbols-BoHi-78h.js";import"./symbol-Dj-f3OIN.js";import"./ErrorBarContext-D1OkKx2v.js";import"./SetGraphicalItem-vhEhcK7R.js";import"./ActiveShapeUtils-DpnAluFx.js";import"./useEffectiveDataKey-Bz9DT4DO.js";import"./getUniqPayload-iFaijQw0.js";import"./uniqBy-CkYi8waI.js";import"./iteratee-G8MuyFOC.js";import"./isArguments-D_mRQkS-.js";import"./Cross-Cb6f5vv6.js";import"./Rectangle-B-i8Vrak.js";import"./util-Dxo8gN5i.js";import"./Sector-2rMerAPX.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
