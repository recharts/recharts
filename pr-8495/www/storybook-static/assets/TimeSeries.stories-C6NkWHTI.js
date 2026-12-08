import{R as e}from"./iframe-BXl_81OY.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-D002BYdE.js";import{R as h}from"./zIndexSlice-Ce6ZxjCv.js";import{C as g}from"./ComposedChart-aGxFG1DN.js";import{L as x}from"./Line-zL_83iOv.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-B2dCNPt6.js";import{T as V}from"./Tooltip-BgZlI-v_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B72ogqoE.js";import"./get-cmkoey9f.js";import"./CartesianAxis-BjEiDHSO.js";import"./Layer-DDVCUvU7.js";import"./Text-C-_IW7r9.js";import"./ZIndexLayer-Dqgp35Oc.js";import"./index-j2LVoBD-.js";import"./index-lX-TpieS.js";import"./Label-Cxl8YhV9.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DZNyqU6p.js";import"./redux-toolkit.esm-Bq4_LG-o.js";import"./types-Bu8gRljY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-k_cSE0Zx.js";import"./index-CQsr-j4F.js";import"./index-CxFVHvzb.js";import"./axisSelectors-0kKFzIda.js";import"./RechartsWrapper-BhSb2_6r.js";import"./index-Bxvi2pkw.js";import"./fillDefinitions-BChsH9dj.js";import"./CartesianChart-CgaqYGi2.js";import"./chartDataContext-BZPnLicn.js";import"./CategoricalChart-cEFlTf56.js";import"./getRadiusAndStrokeWidthFromDot-NpuwKqq5.js";import"./Curve-FYdRVvx6.js";import"./step-BMGV6p97.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BRIfRnzt.js";import"./dataEntryStyles-B7bP0NMT.js";import"./ActivePoints-Bav6SQeB.js";import"./Dot-CFrlpu_P.js";import"./activeStyles-CjNfNMRt.js";import"./useAnimationId-BDdxgv_1.js";import"./Symbols-CmJa7GDo.js";import"./symbol-MZRFSfNf.js";import"./ErrorBarContext-CiMHOrUv.js";import"./SetGraphicalItem-C5UVEAZG.js";import"./ActiveShapeUtils-B402cA10.js";import"./useEffectiveDataKey-Dl719bV2.js";import"./getUniqPayload-DIIsuy7y.js";import"./uniqBy-DU6n0RSH.js";import"./iteratee-zFKISd6k.js";import"./isArguments-zymKnsAs.js";import"./Cross-Btm9zIoX.js";import"./Rectangle-KU8Bj0LC.js";import"./util-Dxo8gN5i.js";import"./Sector-DQgAgfjS.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
