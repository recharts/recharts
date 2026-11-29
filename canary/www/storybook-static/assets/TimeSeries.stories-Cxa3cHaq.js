import{R as e}from"./iframe-bB0cDTBL.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-Dl1ifIq_.js";import{R as h}from"./zIndexSlice-DqbCFDXz.js";import{C as g}from"./ComposedChart-ChizXbWF.js";import{L as x}from"./Line-DECmdK1-.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DuzC7WEz.js";import{T as V}from"./Tooltip-DP_O1BVK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DoG-0kKT.js";import"./get-CjriyByo.js";import"./CartesianAxis-VLF3XgcJ.js";import"./Layer-DcmsiV0T.js";import"./Text-VDNWFpGD.js";import"./ZIndexLayer-vJw3oKKK.js";import"./index-CHO8p4-G.js";import"./index-CWtCAmdX.js";import"./Label-CxyjnMJs.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C2Grm3A1.js";import"./redux-toolkit.esm-DhncJqI1.js";import"./types-2sSXk3IX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BECU31Wn.js";import"./index-B2eoqpMC.js";import"./index-D8txxe3A.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-DAJSnSeY.js";import"./RechartsWrapper-DKF0IyS0.js";import"./index-BPvqFQtx.js";import"./fillDefinitions-DmEKbtFd.js";import"./CartesianChart-EQ03atCx.js";import"./chartDataContext-v2ZKgwDn.js";import"./CategoricalChart-BPcSteSz.js";import"./getRadiusAndStrokeWidthFromDot-CZ0mE4Rp.js";import"./Curve-BbwucfUY.js";import"./step-C2YdJwIy.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-B5TcromY.js";import"./ActivePoints-C2sG0br_.js";import"./Dot-C22xynF5.js";import"./activeStyles-DTgxlq63.js";import"./useAnimationId-ByOqcYdd.js";import"./Symbols-Bmuy6sQw.js";import"./symbol-DJVxO0G5.js";import"./ErrorBarContext-hRXcl-UW.js";import"./SetGraphicalItem-D8saqWML.js";import"./ActiveShapeUtils-BlQiRRa5.js";import"./useEffectiveDataKey-B4n_7t5x.js";import"./getUniqPayload-DhpLyKeb.js";import"./uniqBy-T_eM-QO9.js";import"./iteratee-VEStcReI.js";import"./isArguments-yB-y1yaH.js";import"./Cross-INlzefJn.js";import"./Rectangle-BOwWkuzP.js";import"./util-Dxo8gN5i.js";import"./Sector-sYgmZbZ4.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
