import{R as e}from"./iframe-DMakdxM6.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DFsSEinm.js";import{R as h}from"./zIndexSlice-DeJ7FYpI.js";import{C as g}from"./ComposedChart-CQO4yAki.js";import{L as x}from"./Line-Cbb25NFD.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-BtrbAHDc.js";import{T as V}from"./Tooltip-9dCPL_9V.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BuhghYSj.js";import"./get-cmkoey9f.js";import"./CartesianAxis-DryXgfbf.js";import"./Layer-BJWww1dk.js";import"./Text-t0zdh4mb.js";import"./ZIndexLayer-BqYQk_Ku.js";import"./index-BQRSkjZp.js";import"./index-D2qlnCo4.js";import"./Label-ClCST0FP.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B5SFTKLF.js";import"./redux-toolkit.esm-CyUdSqiu.js";import"./types-CgcVjWWX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ChPqYYEo.js";import"./index-B6sUmlMp.js";import"./index-BOWB3x8a.js";import"./axisSelectors-WENo5QRp.js";import"./RechartsWrapper-Q5H2VfGH.js";import"./index-h0lwOxU2.js";import"./fillDefinitions-CM3HltFv.js";import"./CartesianChart-D3X3ztKr.js";import"./chartDataContext-CKUis0wb.js";import"./CategoricalChart-CMDkm3bl.js";import"./getRadiusAndStrokeWidthFromDot-CB5UzGXw.js";import"./Curve-CVhUD5lD.js";import"./step-BrS8ovYF.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Bf1ZBEbX.js";import"./dataEntryStyles-CEhvDXDn.js";import"./ActivePoints-B5uaTGMk.js";import"./Dot-B4UYRBmx.js";import"./activeStyles-Dxlfootc.js";import"./useAnimationId-b11mOlDh.js";import"./Symbols-DZt94rYS.js";import"./symbol-vAuKqaSP.js";import"./ErrorBarContext-CwXVfrT9.js";import"./SetGraphicalItem-DjsQrZIo.js";import"./ActiveShapeUtils-Bo4Aw0tR.js";import"./useEffectiveDataKey-ChzkFvqQ.js";import"./getUniqPayload-Cf_Vo_vQ.js";import"./uniqBy-BEEJzgsj.js";import"./iteratee-C_e9uSak.js";import"./isArguments-CWbf9ZD-.js";import"./Cross-DJdORGww.js";import"./Rectangle-Dhls8Aqj.js";import"./util-Dxo8gN5i.js";import"./Sector-CpoFXCCB.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
