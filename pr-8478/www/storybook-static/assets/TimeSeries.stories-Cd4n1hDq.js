import{R as e}from"./iframe-Cj0Sfzfp.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-ybxxusJj.js";import{R as h}from"./zIndexSlice-L2Gg6a5O.js";import{C as g}from"./ComposedChart-CYNr76_A.js";import{L as x}from"./Line-CxkHIwyV.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-CnBcGPCa.js";import{T as V}from"./Tooltip-tAb4y1eF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dd-m7H8d.js";import"./get-cmkoey9f.js";import"./CartesianAxis-D6zlkVPY.js";import"./Layer--iYCqVGs.js";import"./Text-Dmti1nfk.js";import"./ZIndexLayer-C5ZqiGx0.js";import"./index-Bw2IwkXu.js";import"./index-DZpI-JJO.js";import"./Label-CYK0pNTO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_aKU8efK.js";import"./redux-toolkit.esm-DeRJgS-U.js";import"./types-BTOK3bfD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CGtENkhG.js";import"./index-BZnE1LoA.js";import"./index-QDSrjLxO.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-BQpPxuA3.js";import"./RechartsWrapper-BdnjrGGe.js";import"./index-CMKtQPcB.js";import"./fillDefinitions-CPBMySYV.js";import"./CartesianChart-DAV367Ig.js";import"./chartDataContext-zQffChOY.js";import"./CategoricalChart-2FJKxXry.js";import"./getRadiusAndStrokeWidthFromDot-D-eKGj3x.js";import"./Curve-BeKLDF0k.js";import"./step-DIQVUG3R.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BQ_9y47O.js";import"./dataEntryStyles-BBKKcPlg.js";import"./ActivePoints-BwbmO3RC.js";import"./Dot-CVZYOwfS.js";import"./activeStyles-BLANvGGQ.js";import"./useAnimationId-D_FMIVt6.js";import"./Symbols-DcNMTVeT.js";import"./symbol-BVF0I8-X.js";import"./ErrorBarContext-CloZ3i_W.js";import"./SetGraphicalItem-CATKpuH1.js";import"./ActiveShapeUtils-BUTMKzIr.js";import"./useEffectiveDataKey-DS4tUgTy.js";import"./getUniqPayload-C1U1qkTJ.js";import"./uniqBy-DV8lR_pQ.js";import"./iteratee-BEQ2LsCH.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BqO9epuk.js";import"./Rectangle-BDQjPMQO.js";import"./util-Dxo8gN5i.js";import"./Sector-7spvzJI9.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
