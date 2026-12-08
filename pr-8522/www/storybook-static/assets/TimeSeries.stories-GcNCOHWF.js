import{R as e}from"./iframe-DRuz_5S9.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-gFCKt50V.js";import{R as h}from"./zIndexSlice-dPMxxS1t.js";import{C as g}from"./ComposedChart-BbSUf2Wa.js";import{L as x}from"./Line-urH9HDxx.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BkK1SoI2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-xDAHL3jj.js";import"./get-DleaNqK5.js";import"./CartesianAxis-CaZTr-Ro.js";import"./Layer-CYi9sFM7.js";import"./Text-C8yi2szj.js";import"./ZIndexLayer-Dt-YqAKY.js";import"./index-CxPkNwVz.js";import"./index-De1PvpIC.js";import"./Label-kDaP_Pfl.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bw8zJN1K.js";import"./redux-toolkit.esm-BkM-bOb2.js";import"./types-CajgEyaw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ChmoNzFm.js";import"./index-BOEHTcbr.js";import"./index-CDtxZTSZ.js";import"./axisSelectors-Dt0NtEf0.js";import"./RechartsWrapper-CvGkyvNe.js";import"./index-ctwz3gwJ.js";import"./fillDefinitions-CnuP0PEQ.js";import"./CartesianChart-D8N7E1XM.js";import"./chartDataContext-GsEvk2HS.js";import"./CategoricalChart-BlJx2F54.js";import"./getRadiusAndStrokeWidthFromDot-DnMJYhoh.js";import"./Curve-BuLzAeYd.js";import"./step-Bo2otsNG.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CWRrR48j.js";import"./useAnimationId-BeMjifZq.js";import"./dataEntryStyles-9h_1dXgi.js";import"./ActivePoints-C7_LwjGO.js";import"./Dot-D03HGerh.js";import"./activeStyles-H_14sjyL.js";import"./Symbols-TGSzKlhH.js";import"./symbol-CNG2ND4P.js";import"./ErrorBarContext-Br-96Tu7.js";import"./SetGraphicalItem-BRB9m572.js";import"./ActiveShapeUtils-BLcCV2LG.js";import"./useEffectiveDataKey-B7tFCXf_.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dbs1x2F4.js";import"./Rectangle-79MFZIfK.js";import"./util-Dxo8gN5i.js";import"./Sector-CRQUcGaC.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
