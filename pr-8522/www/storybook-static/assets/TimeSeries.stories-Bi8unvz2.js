import{R as e}from"./iframe-_619MQoL.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CUDSmxNw.js";import{R as h}from"./zIndexSlice-0Wgro5qm.js";import{C as g}from"./ComposedChart-Bmt51NRJ.js";import{L as x}from"./Line-CcdUgLOO.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-DB7HqKTn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-d_X6_hOS.js";import"./get-DleaNqK5.js";import"./CartesianAxis-DgHzegCx.js";import"./Layer-Bc6a_8zS.js";import"./Text-YG_kA-y7.js";import"./ZIndexLayer-Vo5Vbenn.js";import"./index-CRr2AWtG.js";import"./index-DgKbgq-F.js";import"./Label-DTsnTEZW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B4N0xF4m.js";import"./redux-toolkit.esm-C0COx4mJ.js";import"./types-CbiWO33b.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CegbXE81.js";import"./index-DIPt0DqW.js";import"./index-Iy36wSVR.js";import"./axisSelectors-T_MXp4xV.js";import"./RechartsWrapper-Czj-l0AI.js";import"./index-Dfy78OoQ.js";import"./fillDefinitions-B74qvHkU.js";import"./CartesianChart-uqYxk8Pd.js";import"./chartDataContext-D-stDyLw.js";import"./CategoricalChart-COzx3kDq.js";import"./getRadiusAndStrokeWidthFromDot-BOpZo2ZK.js";import"./Curve-DPEHt6iV.js";import"./step-B6l83ptZ.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DJ0-TxPX.js";import"./useAnimationId-dODg-PgW.js";import"./dataEntryStyles-BEXId1m3.js";import"./ActivePoints-B6yR98F2.js";import"./Dot-CKFDT33f.js";import"./activeStyles-f1P4Co38.js";import"./Symbols-D4nr887C.js";import"./symbol-C9Ml5zjg.js";import"./ErrorBarContext-CkEQFzha.js";import"./SetGraphicalItem-wFzLArLf.js";import"./ActiveShapeUtils-3dmcFZ10.js";import"./useEffectiveDataKey-lK0_sfzh.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-YyaBYHvw.js";import"./Rectangle-DhSdXJOS.js";import"./util-Dxo8gN5i.js";import"./Sector-elQ6Ic8Q.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
