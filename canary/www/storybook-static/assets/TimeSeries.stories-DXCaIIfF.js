import{R as e}from"./iframe-DVHNH_9t.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CuKxdN_P.js";import{R as h}from"./zIndexSlice-DjKaxuLr.js";import{C as g}from"./ComposedChart-CH_17MTX.js";import{L as x}from"./Line-Bd2AVeqb.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-Da0JgBKm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CArz_tjw.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-CeQDHZRt.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-Dal9RDNK.js";import"./index-DttaZbKy.js";import"./index-ourwjRFB.js";import"./Layer-lp1fsi48.js";import"./Text-57LUGmIy.js";import"./ZIndexLayer-BCa_z_yn.js";import"./Label-CBF_DNlt.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BUUV-fzw.js";import"./types-BJLW_rzL.js";import"./getTicks-CrM5znhP.js";import"./zoomAnimationRegistry-q9ChwoZM.js";import"./renderedTicksSlice-B75rcGpx.js";import"./index-CNMSNhvD.js";import"./index-BXYvuTJ-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-O8bzzVMi.js";import"./RechartsWrapper-D5afEVSc.js";import"./index-BwessGsk.js";import"./fillDefinitions-DLjZ4D9_.js";import"./CartesianChart-CxSvN8VV.js";import"./chartDataContext-BkGaf-TV.js";import"./CategoricalChart-CJpY9W2a.js";import"./once-Cymp7K-m.js";import"./Curve-CbG53i1p.js";import"./step-1QL6u4wZ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BKXvFxxC.js";import"./dataEntryStyles-BosyEFUi.js";import"./ActivePoints-IipZOLwZ.js";import"./Dot-CsopHNvu.js";import"./Symbols-DD-r6ro7.js";import"./symbol-CHbj-WqO.js";import"./activeStyles-B0QJjdw1.js";import"./ErrorBarContext-K_axYbiL.js";import"./SetGraphicalItem-TVWNw0dQ.js";import"./useIsDotOffScreen-D7GSXDb6.js";import"./ActiveShapeUtils-CcPiBZik.js";import"./useEffectiveDataKey-DKysoTwp.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BpyKM74w.js";import"./Rectangle-CV6ALixS.js";import"./util-Dxo8gN5i.js";import"./Sector-BMS71qOx.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
